<?php
// Mostrar errores para depuración
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

if (empty($_GET['fechain']) || empty($_GET['fechafin'])) {
    echo json_encode(["existe" => false]);
    exit;
}

$inicio = $_GET['fechain'];
$fin = $_GET['fechafin'];

// $inicio = '2025-05-01';
//$fin = '2025-06-01';


// Aquí crea la conexión
$conexion = new mysqli("localhost", "root", "", "informe_mensual");
if ($conexion->connect_error) {
    echo json_encode(["existe" => false, "error" => "Error en conexión: " . $conexion->connect_error]);
    exit;
}

$query = "SELECT * FROM informes_nutricion WHERE fecha BETWEEN ? AND ?";
$stmt = $conexion->prepare($query);
$stmt->bind_param("ss", $inicio, $fin);
$stmt->execute();
$resultado = $stmt->get_result();

$datos = $resultado->fetch_all(MYSQLI_ASSOC);

echo json_encode([
    "existe" => !empty($datos),
    "nutricion" => $datos
]);

$stmt->close();
$conexion->close();

?>
