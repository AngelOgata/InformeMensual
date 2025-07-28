<?php
header('Content-Type: application/json');
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Conexión a la base de datos
$conexion = new mysqli("localhost", "root", "", "informe_mensual");
if ($conexion->connect_error) {
    echo json_encode(["success" => false, "error" => "Error al conectar: " . $conexion->connect_error]);
    exit;
}

// Recibir los datos del formulario
$medica_primera_vez = $_POST['medica_primera_vez'];
$medica_expedientes_pvez = $_POST['medica_expedientes_pvez'];
$medica_subsecuentes = $_POST['medica_subsecuentes'];
$medica_total_estudiantes = $_POST['medica_total_estudiantes'];
$medica_estudiantes_exito = $_POST['medica_estudiantes_exito'];
$medica_referidos_cantidad = $_POST['medica_referidos_cantidad'];
$medica_referidos_area = $_POST['medica_referidos_area'];
$medica_referidos_contrarreferencia = $_POST['medica_referidos_contrarreferencia'];
$medica_registro_grupales = $_POST['medica_registro_grupales'];
$medica_asistencia_grupales = $_POST['medica_asistencia_grupales'];
$medica_estudiantes_atendidos = $_POST['medica_estudiantes_atendidos'];
$medica_covid_confirmados = $_POST['medica_covid_confirmados'];
$medica_covid_sospechosos = $_POST['medica_covid_sospechosos'];
$medica_influenza_confirmados = $_POST['medica_influenza_confirmados'];
$medica_influenza_sospechosos = $_POST['medica_influenza_sospechosos'];
$medica_estudiantes_descartados = $_POST['medica_estudiantes_descartados'];
$medica_no_criterios = $_POST['medica_no_criterios'];
$medica_ep_inscritos = $_POST['medica_ep_inscritos'];
$medica_ep_inscritos_pvez = $_POST['medica_ep_inscritos_pvez'];
$medica_ep_subsecuentes = $_POST['medica_ep_subsecuentes'];
$fecha = $_POST['fecha'];

// Preparar y ejecutar la actualización
$sql = "UPDATE informes_medica SET 
    medica_primera_vez = ?, 
    medica_expedientes_pvez = ?, 
    medica_subsecuentes = ?, 
    medica_total_estudiantes = ?, 
    medica_estudiantes_exito = ?, 
    medica_referidos_cantidad = ?, 
    medica_referidos_area = ?, 
    medica_referidos_contrarreferencia = ?, 
    medica_registro_grupales = ?, 
    medica_asistencia_grupales = ?, 
    medica_estudiantes_atendidos = ?, 
    medica_covid_confirmados = ?, 
    medica_covid_sospechosos = ?, 
    medica_influenza_confirmados = ?, 
    medica_influenza_sospechosos = ?, 
    medica_estudiantes_descartados = ?, 
    medica_no_criterios = ?, 
    medica_ep_inscritos = ?, 
    medica_ep_inscritos_pvez = ?, 
    medica_ep_subsecuentes = ?
    WHERE fecha = ?";

$stmt = $conexion->prepare($sql);

if (!$stmt) {
    echo json_encode(["success" => false, "error" => "Error en prepare: " . $conexion->error]);
    exit;
}

// 20 enteros y 1 string
$stmt->bind_param("iiiiiiiiiiiiiiiiiiiis",
    $medica_primera_vez,
    $medica_expedientes_pvez,
    $medica_subsecuentes,
    $medica_total_estudiantes,
    $medica_estudiantes_exito,
    $medica_referidos_cantidad,
    $medica_referidos_area,
    $medica_referidos_contrarreferencia,
    $medica_registro_grupales,
    $medica_asistencia_grupales,
    $medica_estudiantes_atendidos,
    $medica_covid_confirmados,
    $medica_covid_sospechosos,
    $medica_influenza_confirmados,
    $medica_influenza_sospechosos,
    $medica_estudiantes_descartados,
    $medica_no_criterios,
    $medica_ep_inscritos,
    $medica_ep_inscritos_pvez,
    $medica_ep_subsecuentes,
    $fecha
);

if ($stmt->execute()) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false, "error" => "Error al ejecutar: " . $stmt->error]);
}

$stmt->close();
$conexion->close();
?>
