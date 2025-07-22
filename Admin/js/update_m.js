document.addEventListener("DOMContentLoaded", () => {
    const btnBuscar = document.getElementById("btnBuscar");

    btnBuscar.addEventListener("click", () => {
        const fechaMes = document.getElementById("fechaMes").value;

        if (!fechaMes) {
            Swal.fire({
                icon: 'warning',
                title: 'Selecciona una fecha',
                text: 'Debes seleccionar un mes antes de buscar.',
                confirmButtonText: 'Ok'
            });
            return;
        }

        fetch("./php/update_medica.php?fechain=" + encodeURIComponent(fechaMes))
            .then(response => response.json())
            .then(data => {
                if (!data.success) {
                    Swal.fire({
                        icon: 'info',
                        title: 'Sin resultados',
                        text: data.error || 'No hay datos para esa fecha.'
                    });
                    return;
                }

                const info = data.datos[0];
                document.getElementById("medica_primera_vez").value = info.medica_primera_vez || 0;
                document.getElementById("medica_expedientes_pvez").value = info.medica_expedientes_pvez || 0;
                document.getElementById("medica_subsecuentes").value = info.medica_subsecuentes || 0;
                document.getElementById("medica_total_estudiantes").value = info.medica_total_estudiantes || 0;
                document.getElementById("medica_estudiantes_exito").value = info.medica_estudiantes_exito || 0;
                document.getElementById("medica_referidos_cantidad").value = info.medica_referidos_cantidad || 0;
                document.getElementById("medica_referidos_area").value = info.medica_referidos_area || 0;
                document.getElementById("medica_registro_grupales").value = info.medica_registro_grupales || 0;
                document.getElementById("medica_reg_grupal").value = info.medica_reg_grupal || 0;
                document.getElementById("medica_asistencia_grupales").value = info.medica_asistencia_grupales || 0;
                /* 
                SELECT id, fecha, primera_vez, medica_expedientes_pvez, medica_subsecuentes, medica_total_estudiantes,
           medica_estudiantes_exito, rmedica_referidos_cantidad, medica_referidos_area, medica_referidos_contrarreferencia,
           medica_registro_grupales, medica_asistencia_grupales, medica_estudiantes_atendidos, medica_covid_confirmados, 
           medica_covid_sospechosos, medica_influenza_confirmados, medica_influenza_sospechosos, medica_estudiantes_descartados, 
           medica_no_criterios, medica_ep_inscritos, medica_ep_inscritos_pvez, medica_ep_subsecuentes 
        FROM informes_medica
                */ 
                Swal.fire({
                    icon: 'success',
                    title: 'Datos cargados',
                    text: 'Los datos médicos se cargaron correctamente.'
                });
            })
            .catch(error => {
                console.error("Error al obtener los datos:", error);
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'Hubo un problema al obtener los datos.'
                });
            });
    });
});

// Botón de PDF
const btnGenerarPDFMedica = document.getElementById("btnGenerarPDFMedica");
if (btnGenerarPDFMedica) {
    btnGenerarPDFMedica.addEventListener("click", (event) => {
        event.preventDefault();
        Swal.fire({
            title: '¿Deseas descargar el reporte?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Sí, descargar',
            cancelButtonText: 'Cancelar',
            showClass: { popup: 'animate__animated animate__fadeIn' },
            hideClass: { popup: 'animate__animated animate__fadeOut' }
        }).then((result) => {
            if (result.isConfirmed) {
                generarPDFMedica(); // Debes tener esta función implementada
            }
        });
    });
}
