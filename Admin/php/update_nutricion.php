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

// Conexión a la base de datos
$conexion = new mysqli("localhost", "root", "", "informe_mensual");
if ($conexion->connect_error) {
    echo json_encode(["existe" => false, "error" => "Error en conexión: " . $conexion->connect_error]);
    exit;
}

// Formatear fecha con día para comparación (por ejemplo, buscar todo el mes)
try {
    $inicio = $_GET['fechain'] . "-01"; // Primer día del mes

    $fechaFinStr = $_GET['fechafin'] . "-01";
    $finDate = new DateTime($fechaFinStr);
    $finDate->modify('last day of this month');
    $fin = $finDate->format('Y-m-d');
} catch (Exception $e) {
    echo json_encode(["existe" => false, "error" => "Fecha inválida"]);
    exit;
}

// Consulta para obtener registros de nutrición en el mes
$query = "
    SELECT id, fecha, primera_vez, expedientes, subs_estudiantes, total_est,
           nutricion_estudiantes_exito, total_sesiones, inbody_pruebas_totales,
           tipo_obeso_sarcopenico, tipo_obeso, tipo_atletico, tipo_equilibrado,
           tipo_otro, reg_grupal, asist_grupal
    FROM informes_nutricion
    WHERE fecha BETWEEN ? AND ?
";

$stmt = $conexion->prepare($query);
$stmt->bind_param("ss", $fecha_inicio, $fecha_fin);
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
