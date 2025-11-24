<?php
require_once __DIR__ . '/../conexion.php';

function response($success, $message) {
    echo json_encode(["success" => $success, "message" => $message]);
    exit;
}

// ----- VALIDACIONES PRINCIPALES -----
if (empty($_POST['fecha'])) {
    response(false, "No seleccionaste ninguna fecha.");
}

$requeridos = [
    'medica_primera_vez',
    'medica_expedientes_pvez',
    'medica_total_estudiantes'
];

foreach ($requeridos as $campo) {
    if (!isset($_POST[$campo]) || $_POST[$campo] === '') {
        response(false, "Faltan datos obligatorios: $campo");
    }
}

// ----- PREPARAR CAMPOS -----
$camposPermitidos = [
    'fecha',
    'medica_primera_vez',
    'medica_expedientes_pvez',
    'medica_subsecuentes',
    'medica_total_estudiantes',
    'medica_estudiantes_exito',
    'medica_referidos_cantidad',
    'medica_referidos_area',
    'medica_referidos_contrarreferencia',
    'medica_registro_grupales',
    'medica_asistencia_grupales',
    'medica_estudiantes_atendidos',
    'medica_covid_confirmados',
    'medica_covid_sospechosos',
    'medica_influenza_confirmados',
    'medica_influenza_sospechosos',
    'medica_estudiantes_descartados',
    'medica_no_criterios',
    'medica_ep_inscritos',
    'medica_ep_inscritos_pvez',
    'medica_ep_subsecuentes',
    'medica_notas'
];

$data = [];
foreach ($camposPermitidos as $campo) {
    if ($campo === 'fecha') {
        $fecha = DateTime::createFromFormat('Y-m', $_POST['fecha']);
        if (!$fecha) response(false, "Formato de fecha inválido.");
        $data['fecha'] = $fecha->format('Y-m-01');
    } else {
        $data[$campo] = $_POST[$campo] ?? null;
    }
}

// ----- VALIDAR FECHAS AFI -----
if (!empty($_POST['afi_fecha'])) {
    foreach ($_POST['afi_fecha'] as $f) {

        // Ignorar valores vacíos
        if (empty($f)) {
            continue; // pasa al siguiente
        }

        $date = DateTime::createFromFormat('Y-m-d', $f);
        $errors = DateTime::getLastErrors();

        if ($errors['warning_count'] > 0 || $errors['error_count'] > 0) {
            response(false, "Formato de fecha inválido en AFI, verifica la fecha: $f");
        }
    }
}
// ----- SQL DINÁMICO -----
$cols = implode(', ', array_map(fn($c) => "`$c`", array_keys($data)));
$placeholders = ':' . implode(', :', array_keys($data));

$sql = "INSERT INTO informes_medica ($cols) VALUES ($placeholders)";

// ----- TRANSACCIÓN -----
$pdo->beginTransaction(); // - Todo queda “en pausa” hasta que digas COMMIT o ROLLBACK

try {
    $stmt = $pdo->prepare($sql);
    $stmt->execute($data); // Se hace el insert pero aún no es definitivo hasta el COMMIT

    $informe_id = $pdo->lastInsertId(); // Obtiene el ID AUTOINCREMENT generado por el INSERT anterior. Y se usará para la tabla de AFIs.

    // ----- AFIs -----
    $afi_fechas = $_POST['afi_fecha'] ?? [];
    $afi_nombres = $_POST['afi_nombre'] ?? [];
    $registrados = $_POST['registrado'] ?? [];
    $asistentes = $_POST['afi_asist'] ?? [];

    $afiSQL = "INSERT INTO afi_registros_medica (id_informe_afi, afi_fecha, afi_nombre, registrado, afi_asist)
               VALUES (?, ?, ?, ?, ?)";

    $afiStmt = $pdo->prepare($afiSQL);

    for ($i = 0; $i < count($afi_fechas); $i++) {
        if (!empty($afi_fechas[$i]) && !empty($afi_nombres[$i])) {
            $afiStmt->execute([
                $informe_id,
                $afi_fechas[$i],
                $afi_nombres[$i],
                $registrados[$i] ?? 0,
                $asistentes[$i] ?? 0
            ]);
        }
    }

    $pdo->commit(); // CONFIRMA todos los cambios hechos desde beginTransaction()
    response(true, "Se guardó correctamente.");

} catch (PDOException $e) {
    $pdo->rollBack(); // Revierte el INSERT del informe y cualquier AFI que ya se hubiera intentado guardar.

    if ($e->getCode() == 23000) {
        response(false, "Ya existe un informe con esa fecha.");
    }

    response(false, "Error al guardar: " . $e->getMessage());
}
?>
