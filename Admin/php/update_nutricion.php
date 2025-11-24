<?php
// Mostrar errores para depuración
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Validación de parámetros
if (empty($_GET['fechain'])) {
    echo json_encode(["success" => false, "error" => "Falta la fecha"]);
    exit;
}

// Conexión con PDO
require_once __DIR__ . '/../../php/conexion.php';

// Formatear fecha con día para comparación (por ejemplo, buscar todo el mes)
try {
    $inicio = $_GET['fechain'] . "-01"; // Primer día del mes
} catch (Exception $e) {
    echo json_encode(["existe" => false, "error" => "Fecha inválida"]);
    exit;
}

// Consulta para obtener registros de nutrición en el mes
$query = "
    SELECT 
* 
FROM informes_nutricion infnut 
LEFT JOIN afi_registros_nutricion arnut
ON arnut.afi_nutri_id = infnut.id
WHERE infnut.fecha = ?
";
$stmt = $conexion->prepare($query);
$stmt->bind_param("s", $inicio);
$stmt->execute();
$resultado = $stmt->get_result();

if ($resultado->num_rows === 0) {
    echo json_encode(["success" => false, "error" => "No se encontraron registros para la fecha"]);
} else {
    $datos = [];
    while ($fila = $resultado->fetch_assoc()) {
        $datos[] = $fila;
    }

    echo json_encode([
        "success" => true,
        "datos" => $datos
    ]);
}

$stmt->close();
$conexion->close();
?>