<?php
if (isset($_GET['inicio']) && isset($_GET['fin'])) {
    $conexion = new mysqli("localhost", "root", "", "informe_mensual");
    $inicio = $_GET['inicio'] . '-01';
    $fin = date("Y-m-t", strtotime($_GET['fin'] . '-01'));

    $sql = "
        SELECT 
            i.id AS informe_id,
            i.fecha,
            i.primera_vez,
            i.expedientes,
            i.subs_estudiantes,
            i.subs_atenciones,
            i.total_est,
            i.total_atenciones,
            i.reg_grupal,
            i.asist_grupal,
            i.afi_calificados,
            i.afi_notas,

            a.afi_fecha,
            a.afi_nombre,
            a.registrado,
            a.afi_asist

        FROM informes_nutricion i
        LEFT JOIN afi_registros_nutricion a ON a.afi_nutri_id = i.id
        WHERE i.fecha BETWEEN ? AND ?
        ORDER BY i.fecha DESC, a.afi_fecha
    ";

    $stmt = $conexion->prepare($sql);
    $stmt->bind_param("ss", $inicio, $fin);
    $stmt->execute();
    $result = $stmt->get_result();

    $informes = [];
    while ($row = $result->fetch_assoc()) {
        $id = $row['informe_id'];
        if (!isset($informes[$id])) {
            $informes[$id] = [
                'fecha' => $row['fecha'],
                'primera_vez' => $row['primera_vez'],
                'expedientes' => $row['expedientes'],
                'subs_estudiantes' => $row['subs_estudiantes'],
                'subs_atenciones' => $row['subs_atenciones'],
                'total_est' => $row['total_est'],
                'total_atenciones' => $row['total_atenciones'],
                'reg_grupal' => $row['reg_grupal'],
                'asist_grupal' => $row['asist_grupal'],
                'afi_calificados' => $row['afi_calificados'],
                'afi_notas' => $row['afi_notas'],
                'afis' => []
            ];
        }

        if ($row['afi_nombre']) {
            $informes[$id]['afis'][] = [
                'fecha' => $row['afi_fecha'],
                'nombre' => $row['afi_nombre'],
                'registrado' => $row['registrado'],
                'asist' => $row['afi_asist']
            ];
        }
    }

    if (!empty($informes)) {
        echo "<h2>Resultados del informe</h2>";
        foreach ($informes as $id => $info) {
            echo "<h3>Informe de " . date("F Y", strtotime($info['fecha'])) . "</h3>";
            echo "<ul>";
            echo "<li><strong>Primera vez:</strong> {$info['primera_vez']}</li>";
            echo "<li><strong>Expedientes:</strong> {$info['expedientes']}</li>";
            echo "<li><strong>Subsecuentes:</strong> {$info['subs_estudiantes']}</li>";
            echo "<li><strong>Total estudiantes:</strong> {$info['total_est']}</li>";
            echo "<li><strong>Sesiones grupales:</strong> {$info['reg_grupal']} registrados, {$info['asist_grupal']} asistentes</li>";
            echo "<li><strong>AFIs calificados:</strong> {$info['afi_calificados']}</li>";
            echo "<li><strong>Comentarios:</strong> {$info['afi_notas']}</li>";
            echo "</ul>";

            if (!empty($info['afis'])) {
                echo "<table border='1'><tr><th>Fecha</th><th>Nombre</th><th>Registrados</th><th>Asistentes</th></tr>";
                foreach ($info['afis'] as $afi) {
                    echo "<tr>";
                    echo "<td>{$afi['fecha']}</td>";
                    echo "<td>{$afi['nombre']}</td>";
                    echo "<td>{$afi['registrado']}</td>";
                    echo "<td>{$afi['asist']}</td>";
                    echo "</tr>";
                }
                echo "</table>";
            } else {
                echo "<p><em>No se registraron AFIs</em></p>";
            }

            echo "<hr>";
        }
    } else {
        echo "<p>No se encontraron informes en ese rango.</p>";
    }
}
?>
