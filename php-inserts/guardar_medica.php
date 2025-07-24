<?php
// Conexión con PDO
try {
    $pdo = new PDO("mysql:host=localhost;dbname=informe_mensual;charset=utf8mb4", "root", "");
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    echo json_encode(["success" => false, "message" => "Error de conexión: " . $e->getMessage()]);
    exit;
}

// Validaciones
if (empty($_POST['fecha'])) {
    echo json_encode(["success" => false, "message" => "No seleccionaste ninguna fecha, veríficalo y vuelve a intentarlo."]);
    exit;
}

if (
    !isset($_POST['medica_primera_vez']) || $_POST['medica_primera_vez'] === '' ||
    !isset($_POST['medica_expedientes_pvez']) || $_POST['medica_expedientes_pvez'] === '' ||
    !isset($_POST['medica_total_estudiantes']) || $_POST['medica_total_estudiantes'] === ''
) {
    echo json_encode(["success" => false, "message" => "Verifica correctamente los datos que estás enviando."]);
    exit;
}

// Recibe datos del formulario
$campos = [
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

$valores = [];

foreach ($campos as $campo) {
    if ($campo === 'fecha') {
        $valores['fecha'] = isset($_POST['fecha']) ? $_POST['fecha'] . '-01' : date('Y-m-01');
    } else {
        $valores[$campo] = $_POST[$campo] ?? null;
    }
}

// Construcción dinámica
$columnas_sql = implode(', ', array_map(fn($c) => "`$c`", array_keys($valores)));
$placeholders = ':' . implode(', :', array_keys($valores));

$sql = "INSERT INTO informes_medica ($columnas_sql) VALUES ($placeholders)";
$stmt = $pdo->prepare($sql);

//Mostrar error de fecha ya existente.
try {
    $stmt->execute($valores);
    $informe_id = $pdo->lastInsertId();
} catch (PDOException $e) {
    if ($e->getCode() == 23000) {
        echo json_encode(["success" => false, "message" => "Ya existe un informe con esa fecha."]);
    } else {
        echo json_encode(["success" => false, "message" => "Ocurrió un error al guardar el informe de física."]);
    }
    exit;
}
// Insertar AFIs si existen
try {
    $afi_fechas = $_POST['afi_fecha'] ?? [];
    $afi_nombres = $_POST['afi_nombre'] ?? [];
    $registrados = $_POST['registrado'] ?? [];
    $asistentes = $_POST['afi_asist'] ?? [];
    $afi_sql = "INSERT INTO afi_registros_medica (id_informe_afi, afi_fecha, afi_nombre, registrado, afi_asist) VALUES (?, ?, ?, ?, ?)";
    $afi_stmt = $pdo->prepare($afi_sql);

    for ($i = 0; $i < count($afi_fechas); $i++) {
        if (!empty($afi_fechas[$i]) && !empty($afi_nombres[$i])) {
            $afi_stmt->execute([
                $informe_id,
                $afi_fechas[$i],
                $afi_nombres[$i],
                $registrados[$i] ?? 0,
                $asistentes[$i] ?? 0
            ]);
        }
    }

    // ✅ Éxito total
    echo json_encode(["success" => true, "message" => "Se guardó correctamente"]);
} catch (PDOException $e) {
    echo json_encode(["success" => false, "message" => "Error al guardar los registros AFI de física: " . $e->getMessage()]);
}
?>
