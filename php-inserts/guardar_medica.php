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
$subs_exito = $_POST['subs_exito'];
$total_ref = $_POST['total_ref'];
$reg_sgrupal = $_POST['reg_sgrupal'];
$reg_grupal = $_POST['reg_grupal'];
$asist_grupal = $_POST['asist_grupal'];
$afi_calificados = $_POST['afi_calificados'];
$subs_temas = $_POST['subs_temas'];
$atendidos_covid = $_POST['atendidos_covid'];
$covid_confirmados = $_POST['covid_confirmados'];
$covid_sospechosos = $_POST['covid_sospechosos'];
$influenza_confirmados = $_POST['influenza_confirmados'];
$influenza_sospechosos = $_POST['influenza_sospechosos'];
$casos_descartados = $_POST['casos_descartados'];
$casos_sin_criterios = $_POST['casos_sin_criterios'];
$num_insc = $_POST['num_insc'];
$insc_primeravez = $_POST['insc_primeravez'];
$estudiantes_subs = $_POST['estudiantes_subs'];
$afi_notas = $_POST['afi_notas'];

// Insertar en la tabla principal
$stmt = $conn->prepare("INSERT INTO informes_medico (
    fecha, primera_vez, expedientes, subs_estudiantes, subs_exito, total_ref,
    reg_sgrupal, reg_grupal, asist_grupal, afi_calificados, subs_temas,
    atendidos_covid, covid_confirmados, covid_sospechosos, influenza_confirmados,
    influenza_sospechosos, casos_descartados, casos_sin_criterios, num_insc,
    insc_primeravez, estudiantes_subs, afi_notas
) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");

$stmt->bind_param(
    "siiisiiiiisiiiiiiiiiss", 
    $fecha, $primera_vez, $expedientes, $subs_estudiantes, $subs_exito, $total_ref,
    $reg_sgrupal, $reg_grupal, $asist_grupal, $afi_calificados, $subs_temas,
    $atendidos_covid, $covid_confirmados, $covid_sospechosos, $influenza_confirmados,
    $influenza_sospechosos, $casos_descartados, $casos_sin_criterios, $num_insc,
    $insc_primeravez, $estudiantes_subs, $afi_notas
);

$stmt->execute();

// Obtener ID del informe insertado
$informe_id = $stmt->insert_id;
$stmt->close();

// Insertar los AFIs
$afi_fechas = $_POST['afi_fecha'];
$afi_nombres = $_POST['afi_nombre'];
$registrados = $_POST['registrado'];
$asistentes = $_POST['afi_asist'];

$afi_stmt = $conn->prepare("INSERT INTO afi_registros_medico (afi_medico_id, afi_fecha, afi_nombre, registrado, afi_asist) VALUES (?, ?, ?, ?, ?)");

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