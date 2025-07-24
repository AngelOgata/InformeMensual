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

        fetch("./php/update_nutricion.php?fechain=" + encodeURIComponent(fechaMes))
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
                document.getElementById("primera_vez").value = info.primera_vez || 0;
                document.getElementById("expedientes").value = info.expedientes || 0;
                document.getElementById("subs_estudiantes").value = info.subs_estudiantes || 0;
                document.getElementById("total_est").value = info.total_est || 0;
                document.getElementById("nutricion_estudiantes_exito").value = info.nutricion_estudiantes_exito || 0;
                document.getElementById("total_sesiones").value = info.total_sesiones || 0;
                document.getElementById("inbody_pruebas_totales").value = info.inbody_pruebas_totales || 0;
                document.getElementById("tipo_obeso_sarcopenico").value = info.tipo_obeso_sarcopenico || 0;
                document.getElementById("tipo_obeso").value = info.tipo_obeso || 0;
                document.getElementById("tipo_atletico").value = info.tipo_atletico || 0;
                document.getElementById("tipo_equilibrado").value = info.tipo_equilibrado || 0;
                document.getElementById("tipo_otro").value = info.tipo_otro || 0;
                document.getElementById("reg_grupal").value = info.reg_grupal || 0;
                document.getElementById("asist_grupal").value = info.asist_grupal || 0;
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


// Actulizacion de los datos de nutrición esto es nuevo y lo hizo copilot
document.addEventListener("DOMContentLoaded", () => {
    const btnModificar = document.getElementById("btnModificar");

    btnModificar.addEventListener("click", async (e) => {
        e.preventDefault();

        const fecha = document.getElementById("fechaMes").value;
        if (!fecha) {
            Swal.fire("Falta la fecha", "Selecciona una fecha antes de modificar", "warning");
            return;
        }
        fetch("./php/actualizacion_nutri.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                fecha: fecha,
                primera_vez: document.getElementById("primera_vez").value,
                expedientes: document.getElementById("expedientes").value,
                subs_estudiantes: document.getElementById("subs_estudiantes").value,
                total_est: document.getElementById("total_est").value,
                nutricion_estudiantes_exito: document.getElementById("nutricion_estudiantes_exito").value,
                total_sesiones: document.getElementById("total_sesiones").value,
                inbody_pruebas_totales: document.getElementById("inbody_pruebas_totales").value,
                tipo_obeso_sarcopenico: document.getElementById("tipo_obeso_sarcopenico").value,
                tipo_obeso: document.getElementById("tipo_obeso").value,
                tipo_atletico: document.getElementById("tipo_atletico").value,
                tipo_equilibrado: document.getElementById("tipo_equilibrado").value,
                tipo_otro: document.getElementById("tipo_otro").value,
                reg_grupal: document.getElementById("reg_grupal").value,
                asist_grupal: document.getElementById("asist_grupal").value,
                afi_fecha0: document.getElementById("afi_fecha0").value,
                afi_fecha1: document.getElementById("afi_fecha1").value,
                afi_fecha2: document.getElementById("afi_fecha2").value,
                afi_nombre0: document.getElementById("afi_nombre0").value,
                afi_nombre1: document.getElementById("afi_nombre1").value,
                afi_nombre2: document.getElementById("afi_nombre2").value,
                registrado0: document.getElementById("registrado0").value,
                registrado1: document.getElementById("registrado1").value,
                registrado2: document.getElementById("registrado2").value,
                afi_asist0: document.getElementById("afi_asist0").value,
                afi_asist1: document.getElementById("afi_asist1").value,
                afi_asist2: document.getElementById("afi_asist2").value
            })
        })
            .then(response => response.json())
            .then(data => {
                if (!data.success) {
                    Swal.fire("Error", data.error || "No se pudo actualizar la información", "error");
                    return;
                }
                Swal.fire("Éxito", "Datos actualizados correctamente", "success");
            })
            .catch(error => {
                console.error("Error al actualizar los datos:", error);
                Swal.fire("Error", "Hubo un problema al actualizar los datos", "error");
            });

    });
});
