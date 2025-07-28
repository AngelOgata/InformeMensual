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
$fisica_primera_vez = $_POST['fisica_primera_vez'];
$fisica_expedientes_pvez = $_POST['fisica_expedientes_pvez'];
$fisica_subsecuentes = $_POST['fisica_subsecuentes'];
$fisica_estudiantes_exito = $_POST[''];
$fisica_total_est = $_POST['fisica_total_est'];
$suma_pruebas_fisicas = $_POST['suma_pruebas_fisicas'];
$fisica_flexibilidad = $_POST['fisica_flexibilidad'];
$fisica_fuerza_muscular = $_POST['fisica_fuerza_muscular'];
$fisica_resistencia_fisica = $_POST['fisica_resistencia_fisica'];
$fisica_registro_sg = $_POST['fisica_registro_sg'];
$fisica_asistencia_sg = $_POST['fisica_asistencia_sg'];
$fecha_mes = $_POST['fechain']; // ej. "2025-07"
$fecha = $fecha_mes . "-01";    // "2025-07-01"

// Actualizar informe general
$query = "
    UPDATE informes_fisica SET 
        fisica_primera_vez = ?,
        fisica_expedientes_pvez = ?,
        fisica_subsecuentes = ?,
        fisica_estudiantes_exito = ?,
        fisica_total_est = ?,
        suma_pruebas_fisicas = ?,
        fisica_flexibilidad = ?,
        fisica_fuerza_muscular = ?,
        fisica_resistencia_fisica = ?,
        fisica_registro_sg = ?,
        fisica_asistencia_sg = ?
    WHERE fecha = ?
";

$stmt = $conexion->prepare($query);
if (!$stmt) {
    echo json_encode(["success" => false, "error" => "Error al preparar la actualización: " . $conexion->error]);
    exit;
}

$stmt->bind_param(
    "sssssssssssssss",  // 15 parámetros
    $fisica_primera_vez, 
    $fisica_expedientes_pvez, 
    $fisica_subsecuentes, 
    $fisica_estudiantes_exito, 
    $fisica_total_est, 
    $suma_pruebas_fisicas, 
    $fisica_flexibilidad, 
    $fisica_fuerza_muscular,    
    $fisica_resistencia_fisica,
    $fisica_registro_sg,
    $fisica_asistencia_sg,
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
$result = $conexion->query("SELECT id FROM informes_fisica WHERE fecha = '$fecha' LIMIT 1");
if (!$result || !$row = $result->fetch_assoc()) {
    echo json_encode(["success" => false, "error" => "No se encontró el informe para la fecha especificada"]);
    $conexion->close();
    exit;
}

$idInforme = $row['id'];

// Eliminar registros AFI existentes
$conexion->query("DELETE FROM afi_registros_fisica WHERE id_informe_afi = $idInforme");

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
            INSERT INTO afi_registros_fisica 
            (id_informe_afi, afi_fecha, afi_nombre, registrado, afi_asist) 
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






