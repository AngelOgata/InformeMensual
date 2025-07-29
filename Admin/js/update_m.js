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

                console.log("datos ", data.datos);

                const info = data.datos[0];
                document.getElementById("medica_primera_vez").value = info.medica_primera_vez || 0;
                document.getElementById("medica_expedientes_pvez").value = info.medica_expedientes_pvez || 0;
                document.getElementById("medica_subsecuentes").value = info.medica_subsecuentes || 0;
                document.getElementById("medica_total_estudiantes").value = info.medica_total_estudiantes || 0;
                document.getElementById("medica_estudiantes_exito").value = info.medica_estudiantes_exito || 0;
                document.getElementById("medica_referidos_cantidad").value = info.medica_referidos_cantidad || 0;
                document.getElementById("medica_referidos_contrarreferencia").value = info.medica_referidos_contrarreferencia || 0;
                document.getElementById("medica_referidos_area").value = info.medica_referidos_area || 0;
                document.getElementById("medica_registro_grupales").value = info.medica_registro_grupales || 0;
                document.getElementById("medica_asistencia_grupales").value = info.medica_asistencia_grupales || 0;
                document.getElementById("medica_estudiantes_atendidos").value = info.medica_estudiantes_atendidos || 0;
                document.getElementById("medica_covid_confirmados").value = info.medica_covid_confirmados || 0;
                document.getElementById("medica_covid_sospechosos").value = info.medica_covid_sospechosos || 0;
                document.getElementById("medica_influenza_confirmados").value = info.medica_influenza_confirmados || 0;
                document.getElementById("medica_influenza_sospechosos").value = info.medica_influenza_sospechosos || 0;
                document.getElementById("medica_estudiantes_descartados").value = info.medica_estudiantes_descartados || 0;
                document.getElementById("medica_no_criterios").value = info.medica_no_criterios || 0;
                document.getElementById("medica_ep_inscritos").value = info.medica_ep_inscritos || 0;
                document.getElementById("medica_ep_inscritos_pvez").value = info.medica_ep_inscritos_pvez || 0;
                document.getElementById("medica_ep_subsecuentes").value = info.medica_ep_subsecuentes || 0;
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


// Actulizacion de los datos de medica
document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("form-med");

    formulario.addEventListener("submit", async (e) => {
        e.preventDefault(); // Previene el recargo de la página

        const fecha = document.getElementById("fechaMes").value;
        if (!fecha) {
            Swal.fire("Falta la fecha", "Selecciona una fecha antes de modificar", "warning");
            return;
        }

        const formData = new FormData(formulario);

        try {
            const respuesta = await fetch("./php/actualizacion_medica.php", {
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
