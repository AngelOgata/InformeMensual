<?php
// Configuración común
$host = "localhost";
$usuario = "root";
$contrasena = "";
$basedatos = "informe_mensual";

// Conexión con mysqli
$conexion = new mysqli($host, $usuario, $contrasena, $basedatos);
if ($conexion->connect_error) {
    echo json_encode(["success" => false, "error" => "Error mysqli: " . $conexion->connect_error]);
    exit;
}

// Conexión con PDO
try {
    $pdo = new PDO("mysql:host=$host;dbname=$basedatos;charset=utf8mb4", $usuario, $contrasena);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    echo json_encode(["success" => false, "error" => "Error PDO: " . $e->getMessage()]);
    exit;
}
?>

