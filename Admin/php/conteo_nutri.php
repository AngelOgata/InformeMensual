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

// Conexión con PDO
require_once __DIR__ . '/../../php/conexion.php';

// Consulta preparada
$query = "
    SELECT
        SUM(primera_vez) AS total_primera_vez,
        SUM(expedientes) AS total_expedientes,
        SUM(subs_estudiantes) AS total_subs_estudiantes,
        SUM(total_est) AS total_total_est,
        SUM(nutricion_estudiantes_exito) AS total_nutricion_estudiantes_exito,
        SUM(total_sesiones) AS total_total_sesiones,
        SUM(inbody_pruebas_totales) AS total_inbody_pruebas_totales,
        SUM(tipo_obeso_sarcopenico) AS total_tipo_obeso_sarcopenico,
        SUM(tipo_obeso) AS total_tipo_obeso,
        SUM(tipo_atletico) AS total_tipo_atletico,
        SUM(tipo_equilibrado) AS total_tipo_equilibrado,
        SUM(tipo_otro) AS total_tipo_otro,
        SUM(reg_grupal) AS total_reg_grupal,
        SUM(asist_grupal) AS total_asist_grupal
    FROM informes_nutricion
    WHERE fecha BETWEEN ? AND ?
";

$stmt = $conexion->prepare($query);
$stmt->bind_param("ss", $inicio, $fin);
$stmt->execute();
$resultado = $stmt->get_result();
$totales = $resultado->fetch_assoc();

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



//Querys para obtener las AFIS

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


// Conteo total para todos los informes
// Consulta SQL con parámetros ciegos
$query = "
SELECT
  -- Suma total de primera vez
  COALESCE((SELECT SUM(fisica_primera_vez) FROM informes_fisica WHERE fecha BETWEEN ? AND ?), 0) +
  COALESCE((SELECT SUM(medica_primera_vez) FROM informes_medica WHERE fecha BETWEEN ? AND ?), 0) +
  COALESCE((SELECT SUM(primera_vez) FROM informes_nutricion WHERE fecha BETWEEN ? AND ?), 0)
  AS suma_total_primera_vez,

  -- Suma total de expedientes
  COALESCE((SELECT SUM(fisica_expedientes_pvez) FROM informes_fisica WHERE fecha BETWEEN ? AND ?), 0) +
  COALESCE((SELECT SUM(medica_expedientes_pvez) FROM informes_medica WHERE fecha BETWEEN ? AND ?), 0) +
  COALESCE((SELECT SUM(expedientes) FROM informes_nutricion WHERE fecha BETWEEN ? AND ?), 0)
  AS suma_total_expedientes_primera_vez,

  -- Suma total de estudiants subsecuentes
  COALESCE((SELECT SUM(fisica_subsecuentes) FROM informes_fisica WHERE fecha BETWEEN ? AND ?), 0) +
  COALESCE((SELECT SUM(medica_subsecuentes) FROM informes_medica WHERE fecha BETWEEN ? AND ?), 0) +
  COALESCE((SELECT SUM(subs_estudiantes) FROM informes_nutricion WHERE fecha BETWEEN ? AND ?), 0)
  AS suma_total_estudiantes_subsecuentes,

  -- Suma del total de estudiantes
  COALESCE((SELECT SUM(fisica_total_est) FROM informes_fisica WHERE fecha BETWEEN ? AND ?), 0) +
  COALESCE((SELECT SUM(medica_total_estudiantes) FROM informes_medica WHERE fecha BETWEEN ? AND ?), 0) +
  COALESCE((SELECT SUM(total_est) FROM informes_nutricion WHERE fecha BETWEEN ? AND ?), 0)
  AS suma_total_estudiantes_informes,

  -- Suma total de estudiantes con éxito 
  COALESCE((SELECT SUM(fisica_estudiantes_exito) FROM informes_fisica WHERE fecha BETWEEN ? AND ?), 0) +
  COALESCE((SELECT SUM(medica_estudiantes_exito) FROM informes_medica WHERE fecha BETWEEN ? AND ?), 0) +
  COALESCE((SELECT SUM(nutricion_estudiantes_exito) FROM informes_nutricion WHERE fecha BETWEEN ? AND ?), 0)
  AS suma_total_estudiantes_exito,

    -- Suma total de registros grupales
        COALESCE((SELECT SUM(fisica_registro_sg) FROM informes_fisica WHERE fecha BETWEEN ? AND ?), 0) +
        COALESCE((SELECT SUM(medica_registro_grupales) FROM informes_medica WHERE fecha BETWEEN ? AND ?), 0) +
        COALESCE((SELECT SUM(reg_grupal) FROM informes_nutricion WHERE fecha BETWEEN ? AND ?), 0)
        AS suma_total_registros_grupales,

    -- Suma total de asistencias grupales
        COALESCE((SELECT SUM(fisica_asistencia_sg) FROM informes_fisica WHERE fecha BETWEEN ? AND ?), 0) +
        COALESCE((SELECT SUM(medica_asistencia_grupales) FROM informes_medica WHERE fecha BETWEEN ? AND ?), 0) +
        COALESCE((SELECT SUM(asist_grupal) FROM informes_nutricion WHERE fecha BETWEEN ? AND ?), 0)
        AS suma_total_asistencias_grupales
    FROM DUAL
";

// Preparar la consulta
$stmt = $conexion->prepare($query);

// Enlazar los parámetros (12 strings en total: 6 rangos de fecha)
$stmt->bind_param(
    "ssssssssssssssssssssssssssssssssssssssssss", 
    //suma_total_primera_vez
    $inicio, $fin,  // para fisica_primera_vez
    $inicio, $fin,  // para medica_primera_vez
    $inicio, $fin,  // para primera_vez (nutrición)

    //suma_total_expedientes_primera_vez
    $inicio, $fin,  // para fisica_expedientes_pvez
    $inicio, $fin,  // para medica_expedientes_pvez
    $inicio, $fin,   // para expedientes (nutrición)

    //suma_total_estudiantes_subsecuentes
    $inicio, $fin,  // para fisica_subsecuentes
    $inicio, $fin,  // para medica_subsecuentes
    $inicio, $fin,   // para subs_estudiantes (nutrición)

    //Suma del total de estudiantes
    $inicio, $fin,  // para fisica_total_est
    $inicio, $fin,  // para medica_total_estudiantes
    $inicio, $fin,  // para total_est (nutrición)

    //Suma total de estudiantes con éxito 
    $inicio, $fin,  // para fisica_estudiantes_exito
    $inicio, $fin,  // para medica_estudiantes_exito
    $inicio, $fin,   // para nutricion_estudiantes_exito

    //Suma total de registros grupales
    $inicio, $fin,  // para fisica_registro_sg
    $inicio, $fin,  // para medica_registro_grupales
    $inicio, $fin,   // para reg_grupal (nutrición)

    //Suma total de asistencias grupales
    $inicio, $fin,  // para fisica_asistencia_sg
    $inicio, $fin,  // para medica_asistencia_grupales
    $inicio, $fin   // para asist_grupal (nutrición)

);

// Ejecutar y obtener resultados
$stmt->execute();
$resultado = $stmt->get_result();
$suma_informes = $resultado->fetch_assoc();



//AFIS TOTALES SUMA 

$query = "
    SELECT
        COALESCE((SELECT SUM(ar.registrado)
          FROM afi_registros_nutricion ar
          JOIN informes_nutricion inf ON ar.afi_nutri_id = inf.id
          WHERE inf.fecha BETWEEN ? AND ?), 0) +
        COALESCE((SELECT SUM(am.registrado)
          FROM afi_registros_medica am
          JOIN informes_medica im ON am.id_informe_afi = im.id
          WHERE im.fecha BETWEEN ? AND ?), 0) +
        COALESCE((SELECT SUM(af.registrado)
          FROM afi_registros_fisica af
          JOIN informes_fisica i_fis ON af.id_informe_afi = i_fis.id
          WHERE i_fis.fecha BETWEEN ? AND ?), 0)
        AS suma_total_registros_afis, 

        COALESCE((SELECT SUM(ar.afi_asist)
          FROM afi_registros_nutricion ar
          JOIN informes_nutricion inf ON ar.afi_nutri_id = inf.id
          WHERE inf.fecha BETWEEN ? AND ?), 0) +
        COALESCE((SELECT SUM(am.afi_asist)
          FROM afi_registros_medica am
          JOIN informes_medica im ON am.id_informe_afi = im.id
          WHERE im.fecha BETWEEN ? AND ?), 0) +
        COALESCE((SELECT SUM(af.afi_asist)
          FROM afi_registros_fisica af
          JOIN informes_fisica i_fis ON af.id_informe_afi = i_fis.id
          WHERE i_fis.fecha BETWEEN ? AND ?), 0)
        AS suma_total_asistencias_afis
    FROM DUAL
";
// Preparar la consulta
$stmt_afis = $conexion->prepare($query);
$stmt_afis->bind_param(
    "ssssssssssss",  // 12 parámetros
    $inicio, $fin,   // 1er rango para SUM(ar.registrado)
    $inicio, $fin,   // 2do rango para SUM(am.registrado)
    $inicio, $fin,   // 3er rango para SUM(af.registrado)
    $inicio, $fin,   // 4to rango para SUM(ar.afi_asist)
    $inicio, $fin,   // 5to rango para SUM(am.afi_asist)
    $inicio, $fin    // 6to rango para SUM(af.afi_asist)


);
$stmt_afis->execute();
$result_afis = $stmt_afis->get_result();
$afis_totales = $result_afis->fetch_assoc();

// Cerrar la conexión
$stmt->close();
$conexion->close();


echo json_encode([
    "nutricion" => [
        "existe" => !empty(array_filter($totales, fn($v) => $v !== null && $v > 0)),
        "datos"  => $totales
    ],
    "afis_nutricion" => [
        "existe" => !empty(array_filter($total_afis, fn($v) => $v !== null && $v > 0)),
        "datos"  => $total_afis
    ],
    "medica" => [
        "existe" => !empty(array_filter($totales_medica, fn($v) => $v !== null && $v > 0)),
        "datos"  => $totales_medica
    ],
    "afis_medica" => [
        "existe" => !empty(array_filter($afis_medica, fn($v) => $v !== null && $v > 0)),
        "datos"  => $afis_medica
    ],
    "fisica" => [
        "existe" => !empty(array_filter($totales_fisica, fn($v) => $v !== null && $v > 0)),
        "datos"  => $totales_fisica
    ],
    "afis_fisica" => [
        "existe" => !empty(array_filter($afis_fisica, fn($v) => $v !== null && $v > 0)),
        "datos"  => $afis_fisica
    ],
    "suma_informes" => [
        "existe" => !empty(array_filter($suma_informes, fn($v) => $v !== null && $v > 0)),
        "datos"  => $suma_informes
    ],
    "afis_totales" => [
        "existe" => !empty(array_filter($afis_totales, fn($v) => $v !== null && $v > 0)),
        "datos"  => $afis_totales
    ]
]);
