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

        fetch("./php/update_fisica.php?fechain=" + encodeURIComponent(fechaMes))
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
                document.getElementById("fisica_primera_vez").value = info.fisica_primera_vez || 0;
                document.getElementById("fisica_expedientes_pvez").value = info.fisica_expedientes_pvez || 0;
                document.getElementById("fisica_subsecuentes").value = info.fisica_subsecuentes || 0;
                document.getElementById("fisica_estudiantes_exito").value = info.fisica_estudiantes_exito || 0;
                document.getElementById("fisica_total_est").value = info.fisica_total_est || 0;
                document.getElementById("suma_pruebas_fisicas").value = info.suma_pruebas_fisicas || 0;
                document.getElementById("fisica_flexibilidad").value = info.fisica_flexibilidad || 0;
                document.getElementById("fisica_fuerza_muscular").value = info.fisica_fuerza_muscular || 0;
                document.getElementById("fisica_resistencia_fisica").value = info.fisica_resistencia_fisica || 0;
                document.getElementById("fisica_registro_sg").value = info.fisica_registro_sg || 0;
                document.getElementById("fisica_asistencia_sg").value = info.fisica_asistencia_sg || 0;
                //AFIS
                document.getElementById("afi_fecha0").value = data.datos[0].afi_fecha || 0;
                document.getElementById("afi_fecha1").value = data.datos[1].afi_fecha || 0;
                document.getElementById("afi_fecha2").value = data.datos[2].afi_fecha || 0;
                document.getElementById("afi_nombre0").value = data.datos[0].afi_nombre || '';
                document.getElementById("afi_nombre1").value = data.datos[1].afi_nombre || '';
                document.getElementById("afi_nombre2").value = data.datos[2].afi_nombre || '';
                document.getElementById("registrado0").value = data.datos[0].registrado || '';
                document.getElementById("registrado1").value = data.datos[1].registrado || '';
                document.getElementById("registrado2").value = data.datos[2].registrado || '';
                document.getElementById("afi_asist0").value = data.datos[0].afi_asist || '';
                document.getElementById("afi_asist1").value = data.datos[1].afi_asist || ''; 
                document.getElementById("afi_asist2").value = data.datos[2].afi_asist || ''; 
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
const btnGenerarPDFMedica = document.getElementById("btnGenerarPDFFisica");
if (btnGenerarPDFMedica) {
    btnGenerarPDFMedica.addEventListener("click", (event) => {
        event.preventDefault();
        Swal.fire({
            title: '¿Deseas actualizar el reporte?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Sí, descargar',
            cancelButtonText: 'Cancelar',
            showClass: { popup: 'animate__animated animate__fadeIn' },
            hideClass: { popup: 'animate__animated animate__fadeOut' }
        }).then((result) => {
            if (result.isConfirmed) {
                generarPDFFisica(); // Debes tener esta función implementada
            }
        });
    });
}