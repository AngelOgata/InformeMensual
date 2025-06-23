<?php
// Mostrar errores para depuración
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Validación de parámetros
if (empty($_GET['fechain']) || empty($_GET['fechafin'])) {
    echo json_encode(["existe" => false, "error" => "Parámetros incompletos"]);
    exit;
}

// Convertir fechas en formato completo
try {
    $inicio = $_GET['fechain'] . "-01"; // Primer día del mes

    $fechaFinStr = $_GET['fechafin'] . "-01";
    $finDate = new DateTime($fechaFinStr);
    $finDate->modify('last day of this month');
    $fin = $finDate->format('Y-m-d');
} catch (Exception $e) {
    echo json_encode(["existe" => false, "error" => "Fecha inválida"]);
    exit;
}

// Conexión a la base de datos
$conexion = new mysqli("localhost", "root", "", "informe_mensual");
if ($conexion->connect_error) {
    echo json_encode(["existe" => false, "error" => "Error en conexión: " . $conexion->connect_error]);
    exit;
}

// Consulta preparada
$query = "
    SELECT
        SUM(primera_vez) AS total_primera_vez,
        SUM(expedientes) AS total_expedientes,
        SUM(subs_estudiantes) AS total_subs_estudiantes,
        SUM(subs_atenciones) AS total_subs_atenciones,
        SUM(total_est) AS total_total_est,
        SUM(total_atenciones) AS total_total_atenciones,
        SUM(reg_grupal) AS total_reg_grupal,
        SUM(asist_grupal) AS total_asist_grupal,
        SUM(afi_calificados) AS total_afi_calificados
    FROM informes_nutricion
    WHERE fecha BETWEEN ? AND ?
";

$stmt = $conexion->prepare($query);
$stmt->bind_param("ss", $inicio, $fin);
$stmt->execute();
$resultado = $stmt->get_result();
$totales = $resultado->fetch_assoc();


//Query para medica


// Consulta preparada para la tabla médica
$query = "
    SELECT
        SUM(medica_primera_vez) AS total_medica_primera_vez,
        SUM(medica_expedientes_pvez) AS total_medica_expedientes_pvez,
        SUM(medica_subsecuentes) AS total_medica_subsecuentes,
        SUM(medica_total_estudiantes) AS total_medica_total_estudiantes,
        SUM(medica_estudiantes_exito) AS total_medica_estudiantes_exito,
        SUM(medica_referidos_cantidad) AS total_medica_referidos_cantidad,
        SUM(medica_referidos_contrarreferencia) AS total_medica_referidos_contrarreferencia,
        SUM(medica_registro_grupales) AS total_medica_registro_grupales,
        SUM(medica_asistencia_grupales) AS total_medica_asistencia_grupales,
        SUM(medica_estudiantes_atendidos) AS total_medica_estudiantes_atendidos,
        SUM(medica_covid_confirmados) AS total_medica_covid_confirmados,
        SUM(medica_covid_sospechosos) AS total_medica_covid_sospechosos,
        SUM(medica_influenza_confirmados) AS total_medica_influenza_confirmados,
        SUM(medica_influenza_sospechosos) AS total_medica_influenza_sospechosos,
        SUM(medica_estudiantes_descartados) AS total_medica_estudiantes_descartados,
        SUM(medica_no_criterios) AS total_medica_no_criterios,
        SUM(medica_ep_inscritos) AS total_medica_ep_inscritos,
        SUM(medica_ep_inscritos_pvez) AS total_medica_ep_inscritos_pvez,
        SUM(medica_ep_subsecuentes) AS total_medica_ep_subsecuentes
    FROM informes_medica
    WHERE fecha BETWEEN ? AND ?
";

$stmt = $conexion->prepare($query);
$stmt->bind_param("ss", $inicio, $fin);
$stmt->execute();
$resultado = $stmt->get_result();
$totales_medica = $resultado->fetch_assoc();


//Consulta para obtener los totales de física. 

$query = "
    SELECT 
        SUM(fisica_primera_vez) AS total_fisica_primera_vez,
        SUM(fisica_expedientes_pvez) AS total_fisica_expedientes_pvez,
        SUM(fisica_subsecuentes) AS total_fisica_subsecuentes,
        SUM(fisica_total_est) AS total_fisica_total_est,
        SUM(fisica_estudiantes_exito) AS total_fisica_estudiantes_exito,
        SUM(suma_pruebas_fisicas) AS total_suma_pruebas_fisicas,
        SUM(fisica_flexibilidad) AS total_fisica_flexibilidad,
        SUM(fisica_fuerza_muscular) AS total_fisica_fuerza_muscular,
        SUM(fisica_resistencia_fisica) AS total_fisica_resistencia_fisica,
        SUM(fisica_registro_sg) AS total_fisica_registro_sg,
        SUM(fisica_asistencia_sg) AS total_fisica_asistencia_sg
    FROM informes_fisica
    WHERE fecha BETWEEN ? AND ?;";

$stmt = $conexion->prepare($query);
$stmt->bind_param("ss", $inicio, $fin);
$stmt->execute();
$resultado = $stmt->get_result();
$totales_fisica = $resultado->fetch_assoc();



//Query para obtener las AFIS
$query = "
   SELECT 
  MIN(inf.fecha) AS fecha_inicio,
  MAX(inf.fecha) AS fecha_fin,
  SUM(ar.registrado) AS total_registrados,
  SUM(ar.afi_asist) AS total_asistencia
FROM afi_registros_nutricion ar
LEFT JOIN informes_nutricion inf 
  ON ar.afi_nutri_id = inf.id
WHERE inf.fecha BETWEEN ? AND ?;

";

$stmt = $conexion->prepare($query);
$stmt->bind_param("ss", $inicio, $fin);
$stmt->execute();
$resultado = $stmt->get_result();
$total_afis = $resultado->fetch_assoc();

//Query para AFIS de area medica

//Query para obtener las AFIS
$query = "
   SELECT 
  MIN(infmed.fecha) AS medica_fecha_inicio,
  MAX(infmed.fecha) AS medica_fecha_fin,
  SUM(armed.registrado) AS medica_total_registrados,
  SUM(armed.afi_asist) AS medica_total_asistencia
FROM afi_registros_medica armed
LEFT JOIN informes_medica infmed
  ON armed.id_informe_afi = infmed.id
WHERE infmed.fecha BETWEEN ? AND ?;

";

$stmt = $conexion->prepare($query);
$stmt->bind_param("ss", $inicio, $fin);
$stmt->execute();
$resultado = $stmt->get_result();
$afis_medica = $resultado->fetch_assoc();


//Query para las AFIS de area fisica

$query = "
   SELECT 
  MIN(inffis.fecha) AS fisica_fecha_inicio,
  MAX(inffis.fecha) AS fisica_fecha_fin,
  SUM(arfis.registrado) AS fisica_total_registrados,
  SUM(arfis.afi_asist) AS fisica_total_asistencia
FROM afi_registros_fisica arfis
LEFT JOIN informes_fisica inffis
  ON arfis.id_informe_afi = inffis.id
WHERE inffis.fecha BETWEEN ? AND ?;

";

$stmt = $conexion->prepare($query);
$stmt->bind_param("ss", $inicio, $fin);
$stmt->execute();
$resultado = $stmt->get_result();
$afis_fisica = $resultado->fetch_assoc();




echo json_encode([
    "existe" => true,
    "nutricion" => $totales,
    "afis_nutricion" => $total_afis,
    "medica" => $totales_medica,
    "afis_medica" => $afis_medica,
    "fisica" => $totales_fisica,
    "afis_fisica" => $afis_fisica

]);


// Cierre de conexiones
$stmt->close();
$conexion->close();
?>
