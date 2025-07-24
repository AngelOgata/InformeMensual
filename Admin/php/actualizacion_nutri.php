<?php
header('Content-Type: application/json');
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Leer datos JSON del body
$data = json_decode(file_get_contents("php://input"), true);

// Validación básica
if (!$data || empty($data['fecha']) || empty($data['id'])) {
    echo json_encode(["success" => false, "error" => "Datos incompletos"]);
    exit;
}

$conexion = new mysqli("localhost", "root", "", "informe_mensual");
if ($conexion->connect_error) {
    echo json_encode(["success" => false, "error" => "Error al conectar: " . $conexion->connect_error]);
    exit;
}

// Actualizar tabla informes_nutricion con los campos que tienes en el formulario
$queryNutricion = "
    UPDATE informes_nutricion
    SET 
        primera_vez = ?,
        expedientes = ?,
        subs_estudiantes = ?,
        total_est = ?,
        nutricion_estudiantes_exito = ?,
        total_sesiones = ?,
        inbody_pruebas_totales = ?,
        tipo_obeso_sarcopenico = ?,
        tipo_obeso = ?,
        tipo_atletico = ?,
        tipo_equilibrado = ?,
        tipo_otro = ?,
        reg_grupal = ?,
        asist_grupal = ?
    WHERE id = ?
";

$stmt = $conexion->prepare($queryNutricion);
$stmt->bind_param(
    "iiiiiiiiiiiiiii",
    $data['primera_vez'],
    $data['expedientes'],
    $data['subs_estudiantes'],
    $data['total_est'],
    $data['nutricion_estudiantes_exito'],
    $data['total_sesiones'],
    $data['inbody_pruebas_totales'],
    $data['tipo_obeso_sarcopenico'],
    $data['tipo_obeso'],
    $data['tipo_atletico'],
    $data['tipo_equilibrado'],
    $data['tipo_otro'],
    $data['reg_grupal'],
    $data['asist_grupal'],
    $data['id']
);
$stmt->execute();
$stmt->close();

// Actualizar registros AFIS sin id: asumimos que el JSON manda arreglo afis con 3 elementos
// Se actualizan filas en afi_registros_nutricion con orden ascendente de id para ese informe_nutricion_id = $data['id']
// Para esto primero obtenemos los 3 IDs relacionados para hacer UPDATE uno a uno

$queryAfiIds = "SELECT id FROM afi_registros_nutricion WHERE informe_nutricion_id = ? ORDER BY id ASC LIMIT 3";
$stmtIds = $conexion->prepare($queryAfiIds);
$stmtIds->bind_param("i", $data['id']);
$stmtIds->execute();
$resultIds = $stmtIds->get_result();

$afiIds = [];
while ($row = $resultIds->fetch_assoc()) {
    $afiIds[] = $row['id'];
}
$stmtIds->close();

if (!empty($data['afis']) && count($afiIds) === count($data['afis'])) {
    for ($i = 0; $i < count($afiIds); $i++) {
        $afi = $data['afis'][$i];

        $queryAfi = "
            UPDATE afi_registros_nutricion
            SET fecha = ?, nombre = ?, registrados = ?, asistentes = ?
            WHERE id = ?
        ";
        $stmtAfi = $conexion->prepare($queryAfi);
        $stmtAfi->bind_param(
            "ssiii",
            $afi['fecha'],
            $afi['nombre'],
            $afi['registrados'],
            $afi['asistentes'],
            $afiIds[$i]
        );
        $stmtAfi->execute();
        $stmtAfi->close();
    }
}

$conexion->close();

echo json_encode(["success" => true, "message" => "Datos actualizados correctamente"]);
?>
