<?php
// Conexión
$conn = new mysqli("localhost", "root", "", "informe_mensual");
if ($conn->connect_error) {
    die("Conexión fallida: " . $conn->connect_error);
}

// Recibe datos del formulario
$fecha = $_POST['fecha'] . '-01'; // convertir YYYY-MM a YYYY-MM-01
$primera_vez = $_POST['primera_vez'];
$expedientes = $_POST['expedientes'];
$subs_estudiantes = $_POST['subs_estudiantes'];
$subs_atenciones = $_POST['subs_atenciones'];
$total_est = $_POST['total_est'];
$total_atenciones = $_POST['total_atenciones'];
$reg_grupal = $_POST['reg_grupal'];
$asist_grupal = $_POST['asist_grupal'];
$afi_calificados = $_POST['afi_calificados'];
$afi_notas = $_POST['afi_notas'];

// Insertar en la tabla principal
$stmt = $conn->prepare("INSERT INTO informes_nutricion (fecha, primera_vez, expedientes, subs_estudiantes, subs_atenciones, total_est, total_atenciones, reg_grupal, asist_grupal, afi_calificados, afi_notas) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
$stmt->bind_param("siiiiiiiiis", $fecha, $primera_vez, $expedientes, $subs_estudiantes, $subs_atenciones, $total_est, $total_atenciones, $reg_grupal, $asist_grupal, $afi_calificados, $afi_notas);
$stmt->execute();

// Obtener ID del informe insertado
$informe_id = $stmt->insert_id;
$stmt->close();

// Insertar los AFIs
$afi_fechas = $_POST['afi_fecha'];
$afi_nombres = $_POST['afi_nombre'];
$registrados = $_POST['registrado'];
$asistentes = $_POST['afi_asist'];

$afi_stmt = $conn->prepare("INSERT INTO afi_registros_nutricion (afi_nutri_id, afi_fecha, afi_nombre, registrado, afi_asist) VALUES (?, ?, ?, ?, ?)");

for ($i = 0; $i < count($afi_fechas); $i++) {
    if (!empty($afi_fechas[$i]) && !empty($afi_nombres[$i])) {
        $afi_stmt->bind_param("issii", $informe_id, $afi_fechas[$i], $afi_nombres[$i], $registrados[$i], $asistentes[$i]);
        $afi_stmt->execute();
    }
}
$afi_stmt->close();

echo "Informe y AFIs guardados correctamente.";
$conn->close();
?>
