<?php
header('Content-Type: application/json');
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Validación de parámetros
if (empty($_GET['fechain'])) {
    echo json_encode(["success" => false, "error" => "Falta la fecha"]);
    exit;
}

// Conexión a la base de datos
$conexion = new mysqli("localhost", "root", "", "informe_mensual");
if ($conexion->connect_error) {
    echo json_encode(["existe" => false, "error" => "Error en conexión: " . $conexion->connect_error]);
    exit;
}

// Formatear fecha con día para comparación (por ejemplo, buscar todo el mes)
try {
    $inicio = $_GET['fechain'] . "-01"; // Primer día del mes
} catch (Exception $e) {
    echo json_encode(["existe" => false, "error" => "Fecha inválida"]);
    exit;
}

// Consulta para obtener registros de medicina en el mes
$query = "
    SELECT 
* 
FROM afi_registros_medica armed
LEFT JOIN informes_medica infmed
ON armed.id_informe_afi = infmed.id
WHERE infmed.fecha = ?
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
