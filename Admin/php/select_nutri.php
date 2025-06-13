$informes = [];

while ($row = $result->fetch_assoc()) {
    $id = $row['id']; // id del informe

    // Si aún no existe, se crea
    if (!isset($informes[$id])) {
        $informes[$id] = [
            'fecha' => $row['fecha'],
            'primera_vez' => $row['primera_vez'],
            // ... otros campos del informe
            'afis' => []
        ];
    }

    // Si tiene AFI relacionado, lo agregamos
    if (!empty($row['afi_nombre'])) {
        $informes[$id]['afis'][] = [
            'afi_fecha' => $row['afi_fecha'],
            'afi_nombre' => $row['afi_nombre'],
            'registrado' => $row['registrado'],
            'afi_asist' => $row['afi_asist'],
        ];
    }
}
