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

// Recibir datos POST (usando los nombres exactos del formulario)
$primera_vez = isset($_POST['fisica_primera_vez']) ? (int)$_POST['fisica_primera_vez'] : 0;
$expedientes_pvez = isset($_POST['fisica_expedientes_pvez']) ? (int)$_POST['fisica_expedientes_pvez'] : 0;
$subsecuentes = isset($_POST['fisica_subsecuentes']) ? (int)$_POST['fisica_subsecuentes'] : 0;
$estudiantes_exito = isset($_POST['fisica_estudiantes_exito']) ? (int)$_POST['fisica_estudiantes_exito'] : 0;
$total_estudiantes = isset($_POST['fisica_total_est']) ? (int)$_POST['fisica_total_est'] : 0;

$total_pruebas_exito = isset($_POST['suma_pruebas_fisicas']) ? (int)$_POST['suma_pruebas_fisicas'] : 0;
$prueba_flexibilidad = isset($_POST['fisica_flexibilidad']) ? (int)$_POST['fisica_flexibilidad'] : 0;
$prueba_fuerza = isset($_POST['fisica_fuerza_muscular']) ? (int)$_POST['fisica_fuerza_muscular'] : 0;
$prueba_resistencia = isset($_POST['fisica_resistencia_fisica']) ? (int)$_POST['fisica_resistencia_fisica'] : 0;

$registro_sg = isset($_POST['fisica_registro_sg']) ? (int)$_POST['fisica_registro_sg'] : 0;
$asistencia_sg = isset($_POST['fisica_asistencia_sg']) ? (int)$_POST['fisica_asistencia_sg'] : 0;

$fecha_mes = $_POST['fechain'] ?? null;  // Ejemplo: "2025-07"
if (!$fecha_mes) {
    echo json_encode(["success" => false, "error" => "No se proporcionó la fecha."]);
    exit;
}
$fecha = $fecha_mes . "-01";

// Preparar y ejecutar actualización del informe
$query = "
    UPDATE informes_fisica
    SET 
        fisica_primera_vez = ?,
        fisica_expedientes_pvez = ?,
        fisica_subsecuentes = ?,
        fisica_estudiantes_exito = ?,
        fisica_total_est = ?,       
        total_pruebas_exito = ?,
        prueba_flexibilidad = ?,
        prueba_fuerza = ?,
        prueba_resistencia = ?,
        registro_sg = ?,
        asistencia_sg = ?
    WHERE fecha = ?"
    ;

$stmt = $conexion->prepare($query);
if (!$stmt) {
    echo json_encode(["success" => false, "error" => "Error al preparar la consulta: " . $conexion->error]);
    exit;
}

// Bind params: 11 enteros + 1 string (fecha)
$stmt->bind_param(
    "iiiiiiiiiiis",
    $fisica_primera_vez,
    $fisica_expedientes_pvez,
    $fisica_subsecuentes,
    $fisica_estudiantes_exito,
    $fisica_total_est,          
    $total_pruebas_exito,
    $prueba_flexibilidad,
    $prueba_fuerza,
    $prueba_resistencia,
    $registro_sg,
    $asistencia_sg,
    $fecha
);


if (!$stmt->execute()) {
    echo json_encode(["success" => false, "error" => $stmt->error]);
    $stmt->close();
    $conexion->close();
    exit;
}
$stmt->close();

// Obtener ID del informe para manejar AFIs
$result = $conexion->query("SELECT id FROM informes_fisica WHERE fecha = '$fecha' LIMIT 1");
if (!$result || !$row = $result->fetch_assoc()) {
    echo json_encode(["success" => false, "error" => "No se encontró el informe para la fecha especificada"]);
    $conexion->close();
    exit;
}
$idInforme = $row['id'];

// Eliminar registros AFI existentes para este informe
$conexion->query("DELETE FROM afi_registros_fisica WHERE id_informe_afi = $idInforme");

// Insertar nuevos registros AFI recibidos del formulario
$afi_fechas = $_POST['afi_fecha'] ?? [];
$afi_nombres = $_POST['afi_nombre'] ?? [];
$registrados = $_POST['registrado'] ?? [];
$afi_asists = $_POST['afi_asist'] ?? [];

for ($i = 0; $i < count($afi_nombres); $i++) {
    $afi_fecha = $afi_fechas[$i] ?? '';
    $afi_nombre = trim($afi_nombres[$i] ?? '');
    $registrado = isset($registrados[$i]) ? (int)$registrados[$i] : 0;
    $afi_asist = isset($afi_asists[$i]) ? (int)$afi_asists[$i] : 0;

    if ($afi_nombre !== '') {
        $afi_stmt = $conexion->prepare("
            INSERT INTO afi_registros_fisica 
            (id_informe_afi, afi_fecha, afi_nombre, registrado, afi_asist) 
            VALUES (?, ?, ?, ?, ?)
        ");
        if ($afi_stmt) {
            $afi_stmt->bind_param("issii", $idInforme, $afi_fecha, $afi_nombre, $registrado, $afi_asist);
            $afi_stmt->execute();
            $afi_stmt->close();
        }
    }
}

echo json_encode(["success" => true, "message" => "Datos actualizados correctamente"]);
$conexion->close();
?>
