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
$subs_pruebas = $_POST['subs_pruebas'];
$total_flex = $_POST['total_flex'];
$total_musc = $_POST['total_musc'];
$total_resis = $_POST['total_resis'];
$total_atendidos = $_POST['total_atendidos'];
$total_cum = $_POST['total_cum'];
$reg_grupal = $_POST['reg_grupal'];
$asist_grupal = $_POST['asist_grupal'];
$afi_calificados = $_POST['afi_calificados'];
$afi_notas = $_POST['afi_notas'];

// Insertar en la tabla principal
$stmt = $conn->prepare("INSERT INTO informes_fisica (
    fecha, primera_vez, expedientes, subs_estudiantes, subs_pruebas, 
    total_flex, total_musc, total_resis, total_atendidos, total_cum,
    reg_grupal, asist_grupal, afi_calificados, afi_notas
) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");

$stmt->bind_param(
    "siiiiiiiiiiiis", 
    $fecha, $primera_vez, $expedientes, $subs_estudiantes, $subs_pruebas,
    $total_flex, $total_musc, $total_resis, $total_atendidos, $total_cum,
    $reg_grupal, $asist_grupal, $afi_calificados, $afi_notas
);

$stmt->execute();

// Obtener ID del informe insertado
$informe_id = $stmt->insert_id;
$stmt->close();

// Insertar los AFIs (en este formulario parece que solo hay un AFI, no múltiples como en los otros)
if (!empty($_POST['afi_fecha']) && !empty($_POST['afi_nombre'])) {
    $afi_stmt = $conn->prepare("INSERT INTO afi_registros_fisica (
        afi_fisica_id, afi_fecha, afi_nombre, registrado, afi_asist
    ) VALUES (?, ?, ?, ?, ?)");
    
    $afi_stmt->bind_param(
        "issii", 
        $informe_id, 
        $_POST['afi_fecha'], 
        $_POST['afi_nombre'], 
        $_POST['registrado'], 
        $_POST['afi_asist']
    );
    
    $afi_stmt->execute();
    $afi_stmt->close();
}

echo "Informe y AFI guardados correctamente.";
$conn->close();
?>