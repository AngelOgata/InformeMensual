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

                console.log(data.datos);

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


// Actulizacion de los datos de nutrición
document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("form-fisica");

    formulario.addEventListener("submit", async (e) => {
        e.preventDefault(); // Previene el recargo de la página

        const fecha = document.getElementById("fechaMes").value;
        if (!fecha) {
            Swal.fire("Falta la fecha", "Selecciona una fecha antes de modificar", "warning");
            return;
        }

        const formData = new FormData(formulario);

        try {
            const respuesta = await fetch("./php/actualizacion_fisica.php", {
                method: "POST",
                body: formData
            });

            const resultado = await respuesta.json();

            if (!resultado.success) {
                Swal.fire("Error", resultado.error || "No se pudo actualizar la información", "error");
            } else {
                Swal.fire("Éxito", "Datos actualizados correctamente", "success");
            }

        } catch (error) {
            console.error("Error al actualizar los datos:", error);
            Swal.fire("Error", "Hubo un problema al actualizar los datos", "error");
        }
    });
});