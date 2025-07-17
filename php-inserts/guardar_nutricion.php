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
    echo json_encode(["success" => false, "message" => "No seleccionaste ninguna fecha, verifícalo y vuelve a intentarlo."]);
    exit;
}

if (
    !isset($_POST['primera_vez']) || $_POST['primera_vez'] === '' ||
    !isset($_POST['expedientes']) || $_POST['expedientes'] === '' ||
    !isset($_POST['total_est']) || $_POST['total_est'] === ''
) {
    echo json_encode(["success" => false, "message" => "Verifica correctamente los datos que estás enviando."]);
    exit;
}
$campos = [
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
    'afi_calificados',
    'afi_notas'
];

$valores = [];
foreach ($campos as $campo) {
    if ($campo === 'fecha') {
        $valores['fecha'] = $_POST['fecha'] . '-01';
    } else {
        $valores[$campo] = $_POST[$campo] ?? null;
    }
}

$columnas_sql = implode(', ', array_map(fn($c) => "`$c`", array_keys($valores)));
$placeholders = ':' . implode(', :', array_keys($valores));
$sql = "INSERT INTO informes_nutricion ($columnas_sql) VALUES ($placeholders)";
$stmt = $pdo->prepare($sql);

try {
    $stmt->execute($valores);
    $informe_id = $pdo->lastInsertId();
} catch (PDOException $e) {
    echo json_encode([
        "success" => false,
        "message" => "Error al guardar el informe de nutrición: " . $e->getMessage(),
        "valores" => $valores
    ]);
    exit;
}


try {
    $afi_fechas = $_POST['afi_fecha'] ?? [];
    $afi_nombres = $_POST['afi_nombre'] ?? [];
    $registrados = $_POST['registrado'] ?? [];
    $asistentes = $_POST['afi_asist'] ?? [];
    $afi_sql = "INSERT INTO afi_registros_nutricion (afi_nutri_id, afi_fecha, afi_nombre, registrado, afi_asist) VALUES (?, ?, ?, ?, ?)";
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

    echo json_encode(["success" => true, "message" => "Se guardó correctamente"]);
} catch (PDOException $e) {
    echo json_encode(["success" => false, "message" => "Error al guardar los registros AFI de nutrición: " . $e->getMessage()]);
}