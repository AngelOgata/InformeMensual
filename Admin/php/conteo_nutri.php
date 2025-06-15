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



echo json_encode([
    "existe" => true,
    "nutricion" => $totales,
    "afis" => $total_afis
]);


// Cierre de conexiones
$stmt->close();
$conexion->close();
?>
