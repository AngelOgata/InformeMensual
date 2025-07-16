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
    !isset($_POST['fisica_primera_vez']) || $_POST['fisica_primera_vez'] === '' ||
    !isset($_POST['fisica_expedientes_pvez']) || $_POST['fisica_expedientes_pvez'] === '' ||
    !isset($_POST['fisica_total_est']) || $_POST['fisica_total_est'] === ''
) {
    echo json_encode(["success" => false, "message" => "Verifica correctamente los datos que estás enviando."]);
    exit;
}

// Campos esperados
$campos = [
    'fecha',
    'fisica_primera_vez',
    'fisica_expedientes_pvez',
    'fisica_subsecuentes',
    'fisica_total_est',
    'fisica_estudiantes_exito',
    'suma_pruebas_fisicas',
    'fisica_flexibilidad',
    'fisica_fuerza_muscular',
    'fisica_resistencia_fisica',
    'fisica_registro_sg',
    'fisica_asistencia_sg',
    'fisica_notas'
];

$valores = [];
foreach ($campos as $campo) {
    if ($campo === 'fecha') {
        $valores['fecha'] = $_POST['fecha'] . '-01';
    } else {
        $valores[$campo] = $_POST[$campo] ?? null;
    }
}

// Insertar informe principal
$columnas_sql = implode(', ', array_map(fn($c) => "`$c`", array_keys($valores)));
$placeholders = ':' . implode(', :', array_keys($valores));
$sql = "INSERT INTO informes_fisica ($columnas_sql) VALUES ($placeholders)";
$stmt = $pdo->prepare($sql);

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
    $afi_sql = "INSERT INTO afi_registros_fisica (id_informe_afi, afi_fecha, afi_nombre, registrado, afi_asist) VALUES (?, ?, ?, ?, ?)";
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
