<?php
// Conexión con PDO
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
    'primera_vez',
    'expedientes',
    'total_est'
];

foreach ($requeridos as $campo) {
    if (!isset($_POST[$campo]) || $_POST[$campo] === '') {
        response(false, "Faltan datos obligatorios: $campo");
    }
}

// ----- PREPARAR CAMPOS -----
$camposPermitidos = [
    'fecha',
    'primera_vez',
    'expedientes',
    'subs_estudiantes',
    'total_est',
    'nutricion_estudiantes_exito',
    'total_sesiones',
    'inbody_pruebas_totales',
    'tipo_obeso_sarcopenico',
    'tipo_obeso',
    'tipo_atletico',
    'tipo_equilibrado',
    'tipo_otro',
    'reg_grupal',
    'asist_grupal',
    'afi_notas'
];

$data = [];
foreach ($camposPermitidos as $campo) {
    if ($campo === 'fecha') {
        $fecha = DateTime::createFromFormat('Y-m', $_POST['fecha']);
        if (!$fecha) response(false, "Formato de fecha inválido. Valída e intenta de nuevo.");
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
// ----- SQL DINÁMICO --
$cols = implode(', ', array_map(fn($c) => "`$c`", array_keys($data)));
$placeholders = ':' . implode(', :', array_keys($data));

$sql = "INSERT INTO informes_nutricion ($cols) VALUES ($placeholders)";

// ----- TRANSACCIÓN -----
$pdo->beginTransaction();


try {
    $stmt = $pdo->prepare($sql);
    $stmt->execute($data);
    //Para las AFIs usar el ID del informe insertado
    $informe_id = $pdo->lastInsertId();

    // ----- AFIs -----
    $afi_fechas = $_POST['afi_fecha'] ?? [];
    $afi_nombres = $_POST['afi_nombre'] ?? [];
    $registrados = $_POST['registrado'] ?? [];
    $asistentes = $_POST['afi_asist'] ?? [];

     $afiSQL = "INSERT INTO afi_registros_nutricion (afi_nutri_id, afi_fecha, afi_nombre, registrado, afi_asist)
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

    $pdo->commit();
    response(true, "Se guardó correctamente.");

} catch (PDOException $e) {
     $pdo->rollBack(); // Revierte el INSERT del informe y cualquier AFI que ya se hubiera intentado guardar.
    if ($e->getCode() == 23000) {
        response(false, "Ya existe un informe con esa fecha.");
    }

     response(false, "Error al guardar: " . $e->getMessage());
}