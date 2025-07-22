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
                document.getElementById("medica_primera_vez").value = info.primera_vez || 0;
                document.getElementById("medica_expedientes_pvez").value = info.expedientes || 0;
                document.getElementById("medica_subsistemas").value = info.subs_estudiantes || 0;
                document.getElementById("medica_total_estudiantes").value = info.total_est || 0;
                document.getElementById("medica_estudiantes_exito").value = info.estudiantes_exito || 0;
                document.getElementById("medica_canalizados").value = info.referidos_cantidad || 0;
                document.getElementById("medica_canalizados_area").value = info.referidos_area || 0;
                document.getElementById("medica_contrarreferencia").value = info.referidos_contrarreferencia || 0;
                document.getElementById("medica_reg_grupal").value = info.reg_grupal || 0;
                document.getElementById("medica_asist_grupal").value = info.asist_grupal || 0;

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
