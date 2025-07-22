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
    SELECT id, fecha, medica_primera_vez, medica_expedientes_pvez, medica_subsecuentes, medica_total_estudiantes,
           medica_estudiantes_exito, medica_referidos_cantidad, medica_referidos_area, medica_referidos_contrarreferencia,
           medica_registro_grupales, medica_asistencia_grupales, medica_estudiantes_atendidos, medica_covid_confirmados, 
           medica_covid_sospechosos, medica_influenza_confirmados, medica_influenza_sospechosos, medica_estudiantes_descartados, 
           medica_no_criterios, medica_ep_inscritos, medica_ep_inscritos_pvez, medica_ep_subsecuentes 
        FROM informes_medica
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

    echo json_encode([
        "success" => true,
        "datos" => $datos
    ]);
}

$stmt->close();
$conexion->close();
?>
