<?php
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

// Conexión
$conn = new mysqli("localhost", "root", "", "informe_mensual");
if ($conn->connect_error) {
    die("Conexión fallida: " . $conn->connect_error);
}

// Recibe datos del formulario y valida
$fecha = isset($_POST['fecha']) ? $_POST['fecha'] . '-01' : date('Y-m-01');

$primera_vez = $_POST['primera_vez'] ?? 0;
$expedientes = $_POST['expedientes'] ?? 0;
$subs_estudiantes = $_POST['subs_estudiantes'] ?? 0;
$subs_atenciones = $_POST['subs_atenciones'] ?? 0;
$total_est = $_POST['total_est'] ?? 0;
$total_atenciones = $_POST['total_atenciones'] ?? 0;
$reg_grupal = $_POST['reg_grupal'] ?? 0;
$asist_grupal = $_POST['asist_grupal'] ?? 0;
$afi_calificados = $_POST['afi_calificados'] ?? 0;
$afi_notas = $_POST['afi_notas'] ?? '';

// Preparar statement principal
$stmt = $conn->prepare("INSERT INTO informes_nutricion (
    fecha, primera_vez, expedientes, subs_estudiantes, subs_atenciones, 
    total_est, total_atenciones, reg_grupal, asist_grupal, afi_calificados, afi_notas
) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");

if (!$stmt) {
    die("Error en prepare (principal): " . $conn->error);
}

$stmt->bind_param("siiiiiiiiis", $fecha, $primera_vez, $expedientes, $subs_estudiantes, $subs_atenciones, $total_est, $total_atenciones, $reg_grupal, $asist_grupal, $afi_calificados, $afi_notas);

if (!$stmt->execute()) {
    die("Error al insertar informe: " . $stmt->error);
}

$informe_id = $stmt->insert_id;
$stmt->close();

// Insertar los AFIs
$afi_fechas = $_POST['afi_fecha'] ?? [];
$afi_nombres = $_POST['afi_nombre'] ?? [];
$registrados = $_POST['registrado'] ?? [];
$asistentes = $_POST['afi_asist'] ?? [];

if (count($afi_fechas) !== count($afi_nombres) ||
    count($afi_fechas) !== count($registrados) ||
    count($afi_fechas) !== count($asistentes)) {
    die("Error: Los arrays de AFI no tienen la misma longitud.");
}

$afi_stmt = $conn->prepare("INSERT INTO afi_registros_nutricion (
    afi_nutri_id, afi_fecha, afi_nombre, registrado, afi_asist
) VALUES (?, ?, ?, ?, ?)");

if (!$afi_stmt) {
    die("Error en prepare (AFI): " . $conn->error);
}

for ($i = 0; $i < count($afi_fechas); $i++) {
    if (!empty($afi_fechas[$i]) && !empty($afi_nombres[$i])) {
        $afi_stmt->bind_param("issii", $informe_id, $afi_fechas[$i], $afi_nombres[$i], $registrados[$i], $asistentes[$i]);
        if (!$afi_stmt->execute()) {
            trigger_error("Error al insertar AFI #$i: " . $afi_stmt->error, E_USER_WARNING);
        }
    }
}

$afi_stmt->close();
$conn->close();

echo "✅ Informe y AFIs guardados correctamente.";
?>
