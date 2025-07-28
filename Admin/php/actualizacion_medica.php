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


// Obtener datos del formulario
$medica_primera_vez = $_POST('medica_primera_vez');
$medica_expedientes_pvez = $_POST('medica_expedientes_pvez');
$medica_subsecuentes = $_POST('medica_subsecuentes');
$medica_total_estudiantes = $_POST('medica_total_estudiantes');
$medica_estudiantes_exito = $_POST('medica_estudiantes_exito');
$medica_referidos_cantidad = $_POST('medica_referidos_cantidad');
$medica_referidos_area = $_POST('medica_referidos_area');
$medica_referidos_contrarreferencia = $_POST('medica_referidos_contrarreferencia');
$medica_registro_grupales = $_POST('medica_registro_grupales');
$medica_asistencia_grupales = $_POST('medica_asistencia_grupales');
$medica_estudiantes_atendidos = $_POST('medica_estudiantes_atendidos');
$medica_covid_confirmados = $_POST('medica_covid_confirmados');
$medica_covid_sospechosos = $_POST('medica_covid_sospechosos');
$medica_influenza_confirmados = $_POST('medica_influenza_confirmados');
$medica_influenza_sospechosos = $_POST('medica_influenza_sospechosos');
$medica_estudiantes_descartados = $_POST('medica_estudiantes_descartados');
$medica_no_criterios = $_POST('medica_no_criterios');
$medica_ep_inscritos = $_POST('medica_ep_inscritos');
$medica_ep_inscritos_pvez = $_POST('medica_ep_inscritos_pvez');
$medica_ep_subsecuentes = $_POST('medica_ep_subsecuentes');

$fecha_mes = $_POST['fechain'] ?? date("Y-m");
$fecha = $fecha_mes . "-01"; // Formato YYYY-MM-01

// Actualizar datos médicos
$query = "
    UPDATE informes_medica SET 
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
    WHERE fecha = ?
";

$stmt = $conexion->prepare($query);
if (!$stmt) {
    echo json_encode(["success" => false, "error" => "Error al preparar la actualización: " . $conexion->error]);
    exit;
}

$stmt->bind_param(
    "iiiiiiiiiiiiiiiiiiis",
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

if (!$stmt->execute()) {
    echo json_encode(["success" => false, "error" => $stmt->error]);
    $stmt->close();
    $conexion->close();
    exit;
}
$stmt->close();

// Obtener ID del informe
$result = $conexion->query("SELECT id FROM informes_medica WHERE fecha = '$fecha' LIMIT 1");
if (!$result || !$row = $result->fetch_assoc()) {
    echo json_encode(["success" => false, "error" => "No se encontró el informe para la fecha especificada"]);
    $conexion->close();
    exit;
}
$idInforme = $row['id'];

// Eliminar registros AFI existentes
$conexion->query("DELETE FROM afi_registros_medica WHERE id_informe_afi = $idInforme");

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
            INSERT INTO afi_registros_medica 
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

// Todo correcto
echo json_encode(["success" => true, "message" => "Datos actualizados correctamente"]);
$conexion->close();
?>

