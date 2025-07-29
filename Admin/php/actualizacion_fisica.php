<?php
header('Content-Type: application/json');
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Conexión
$conexion = new mysqli("localhost", "root", "", "informe_mensual");
if ($conexion->connect_error) {
    echo json_encode(["success" => false, "error" => "Error al conectar: " . $conexion->connect_error]);
    exit;
}

// Validar que todos los campos requeridos estén presentes
$requeridos = [
    'fisica_primera_vez', 'fisica_expedientes_pvez', 'fisica_subsecuentes',
    'fisica_estudiantes_exito', 'fisica_total_est', 'suma_pruebas_fisicas',
    'fisica_flexibilidad', 'fisica_fuerza_muscular', 'fisica_resistencia_fisica',
    'fisica_registro_sg', 'fisica_asistencia_sg', 'fecha'
];

foreach ($requeridos as $campo) {
    if (!isset($_POST[$campo])) {
        echo json_encode(["success" => false, "error" => "Falta el campo: $campo"]);
        exit;
    }
}

// Recibir los datos
$fisica_primera_vez = intval($_POST['fisica_primera_vez']);
$fisica_expedientes_pvez = intval($_POST['fisica_expedientes_pvez']);
$fisica_subsecuentes = intval($_POST['fisica_subsecuentes']);
$fisica_estudiantes_exito = intval($_POST['fisica_estudiantes_exito']);
$fisica_total_est = intval($_POST['fisica_total_est']);
$suma_pruebas_fisicas = intval($_POST['suma_pruebas_fisicas']);
$fisica_flexibilidad = intval($_POST['fisica_flexibilidad']);
$fisica_fuerza_muscular = intval($_POST['fisica_fuerza_muscular']);
$fisica_resistencia_fisica = intval($_POST['fisica_resistencia_fisica']);
$fisica_registro_sg = intval($_POST['fisica_registro_sg']);
$fisica_asistencia_sg = intval($_POST['fisica_asistencia_sg']);
$fecha_mes = $_POST['fechain'];
$fecha = $fecha_mes . "-01";

// Actualizar tabla principal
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
    "iiiiiiiiiiis",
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

// Obtener ID del informe actualizado
$select_stmt = $conexion->prepare("SELECT id FROM informes_fisica WHERE fecha = ? LIMIT 1");
$select_stmt->bind_param("s", $fecha);
$select_stmt->execute();
$result = $select_stmt->get_result();
$row = $result->fetch_assoc();
$select_stmt->close();

if (!$row) {
    echo json_encode(["success" => false, "error" => "No se encontró el informe para la fecha especificada"]);
    $conexion->close();
    exit;
}

$idInforme = $row['id'];

// Eliminar registros AFI anteriores
$del_stmt = $conexion->prepare("DELETE FROM afi_registros_fisica WHERE id_informe_afi = ?");
$del_stmt->bind_param("i", $idInforme);
$del_stmt->execute();
$del_stmt->close();

// Insertar nuevos registros AFI
$afi_fechas = $_POST['afi_fecha'] ?? [];
$afi_nombres = $_POST['afi_nombre'] ?? [];
$registrados = $_POST['registrado'] ?? [];
$afi_asists = $_POST['afi_asist'] ?? [];

$afi_count = min(count($afi_fechas), count($afi_nombres), count($registrados), count($afi_asists));

for ($i = 0; $i < $afi_count; $i++) {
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

echo json_encode(["success" => true, "message" => "Datos actualizados correctamente"]);
$conexion->close();
?>





