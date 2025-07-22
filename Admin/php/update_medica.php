<?php
header('Content-Type: application/json');
ini_set('display_errors', 1);
error_reporting(E_ALL);

if (empty($_GET['fechain'])) {
    echo json_encode(["success" => false, "error" => "Falta la fecha"]);
    exit;
}

$conexion = new mysqli("localhost", "root", "", "informe_mensual");
if ($conexion->connect_error) {
    echo json_encode(["success" => false, "error" => "Conexión fallida: " . $conexion->connect_error]);
    exit;
}

$inicio = $_GET['fechain'] . "-01";

$query = "
    SELECT id, fecha, primera_vez, expedientes, subs_estudiantes, total_est,
           nutricion_estudiantes_exito, total_sesiones, inbody_pruebas_totales,
           tipo_obeso_sarcopenico, tipo_obeso, tipo_atletico, tipo_equilibrado,
           tipo_otro, reg_grupal, asist_grupal
    FROM informes_nutricion
    WHERE fecha = ?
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
    echo json_encode(["success" => true, "datos" => $datos]);
}

$stmt->close();
$conexion->close();
?>
