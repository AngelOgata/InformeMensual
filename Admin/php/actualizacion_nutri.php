<?php
header('Content-Type: application/json');
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

$conexion = new mysqli("localhost", "root", "", "informe_mensual");
if ($conexion->connect_error) {
    echo json_encode(["success" => false, "error" => "Error al conectar: " . $conexion->connect_error]);
    exit;
}

// Recibir los datos del formulario
$primera_vez = $_POST['primera_vez'];
$expedientes = $_POST['expedientes'];
$subs_estudiantes = $_POST['subs_estudiantes'];
$total_est = $_POST['total_est'];
$nutricion_estudiantes_exito = $_POST['nutricion_estudiantes_exito'];
$total_sesiones = $_POST['total_sesiones'];
$inbody_pruebas_totales = $_POST['inbody_pruebas_totales'];
$tipo_obeso_sarcopenico = $_POST['tipo_obeso_sarcopenico'];
$tipo_obeso = $_POST['tipo_obeso'];
$tipo_atletico = $_POST['tipo_atletico'];
$tipo_equilibrado = $_POST['tipo_equilibrado'];
$tipo_otro = $_POST['tipo_otro'];
$reg_grupal = $_POST['reg_grupal'];
$asist_grupal = $_POST['asist_grupal'];
$fecha_mes = $_POST['fechain']; // ej. "2025-07"
$fecha = $fecha_mes . "-01";    // "2025-07-01"

// Actualizar informe general
$query = "
    UPDATE informes_nutricion
    SET 
        primera_vez = ?,
        expedientes = ?,
        subs_estudiantes = ?,
        total_est = ?,
        nutricion_estudiantes_exito = ?,
        total_sesiones = ?,
        inbody_pruebas_totales = ?,
        tipo_obeso_sarcopenico = ?,
        tipo_obeso = ?,
        tipo_atletico = ?,
        tipo_equilibrado = ?,
        tipo_otro = ?,
        reg_grupal = ?,
        asist_grupal = ?
    WHERE fecha = ?
";

$stmt = $conexion->prepare($query);
if (!$stmt) {
    echo json_encode(["success" => false, "error" => "Error al preparar la actualización: " . $conexion->error]);
    exit;
}

$stmt->bind_param(
    "sssssssssssssss",  // 15 parámetros
    $primera_vez, 
    $expedientes, 
    $subs_estudiantes, 
    $total_est, 
    $nutricion_estudiantes_exito, 
    $total_sesiones,
    $inbody_pruebas_totales,
    $tipo_obeso_sarcopenico,
    $tipo_obeso,
    $tipo_atletico,
    $tipo_equilibrado,
    $tipo_otro,
    $reg_grupal,
    $asist_grupal,
    $fecha
);

if (!$stmt->execute()) {
    echo json_encode(["success" => false, "error" => $stmt->error]);
    $stmt->close();
    $conexion->close();
    exit;
}
$stmt->close();

// Obtener ID del informe
$result = $conexion->query("SELECT id FROM informes_nutricion WHERE fecha = '$fecha' LIMIT 1");
if (!$result || !$row = $result->fetch_assoc()) {
    echo json_encode(["success" => false, "error" => "No se encontró el informe para la fecha especificada"]);
    $conexion->close();
    exit;
}

$idInforme = $row['id'];

// Eliminar registros AFI existentes
$conexion->query("DELETE FROM afi_registros_nutricion WHERE afi_nutri_id = $idInforme");

// Insertar nuevos AFIs
$afi_fechas = $_POST['afi_fecha'] ?? [];
$afi_nombres = $_POST['afi_nombre'] ?? [];
$registrados = $_POST['registrado'] ?? [];
$afi_asists = $_POST['afi_asist'] ?? [];

for ($i = 0; $i < count($afi_nombres); $i++) {
    $afi_fecha = $afi_fechas[$i] ?? '';
    $afi_nombre = $afi_nombres[$i] ?? '';
    $registrado = $registrados[$i] ?? 0;
    $afi_asist = $afi_asists[$i] ?? 0;

    if (!empty($afi_nombre)) {
        $afi_stmt = $conexion->prepare("
            INSERT INTO afi_registros_nutricion 
            (afi_nutri_id, afi_fecha, afi_nombre, registrado, afi_asist) 
            VALUES (?, ?, ?, ?, ?)
        ");
        if ($afi_stmt) {
            $afi_stmt->bind_param("issss", $idInforme, $afi_fecha, $afi_nombre, $registrado, $afi_asist);
            $afi_stmt->execute();
            $afi_stmt->close();
        }
    }
}

// Todo bien
echo json_encode(["success" => true, "message" => "Datos actualizados correctamente"]);
$conexion->close();
?>

