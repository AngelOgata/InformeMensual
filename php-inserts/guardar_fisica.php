<?php
// Conexión con PDO
try {
    $pdo = new PDO("mysql:host=localhost;dbname=informe_mensual;charset=utf8mb4", "root", "");
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("Error de conexión: " . $e->getMessage());
}

// Validar que la fecha está presente
if (empty($_POST['fecha'])) {
    die("Error: La fecha es obligatoria.");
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

// Recolectar datos
$valores = [];

foreach ($campos as $campo) {
    if ($campo === 'fecha') {
        $valores['fecha'] = isset($_POST['fecha']) ? $_POST['fecha'] . '-01' : date('Y-m-01');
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
    echo "✅ Informe de física guardado correctamente.";
} catch (PDOException $e) {
    if ($e->getCode() == 23000) {
        echo "Error: Ya existe un informe con esa fecha, habla con sistemas para editarlo.";
    } else {
        echo "Ocurrió un error al guardar el informe de física.";
    }
    exit;
}

// Insertar AFIs si existen
try {
    $informe_id = $pdo->lastInsertId();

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
} catch (PDOException $e) {
    echo "Error al guardar los registros AFI de física: " . $e->getMessage();
    exit;
}
?>
