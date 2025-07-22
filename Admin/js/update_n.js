
document.addEventListener("DOMContentLoaded", () => {
    const btnBuscar = document.getElementById("btnBuscar");
    const btnDescargar = document.getElementById("descargar");

    btnBuscar.addEventListener("click", () => {
        console.log("Buscando datos de nutrición...");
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

                // Asumiendo que solo hay un registro, si hay más puedes recorrer el array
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

                Swal.fire({
                    icon: 'success',
                    title: 'Datos cargados',
                    text: 'Los datos de nutrición se cargaron correctamente.',
                    timer: 2000,
                    showConfirmButton: false
                });
            })
            .catch(error => {
                console.error("Error al obtener los datos:", error);
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'Ocurrió un error al buscar los datos.'
                });
            });
    });
});
function inicializarNutricion() {
     const { jsPDF } = window.jspdf; // Si no lo ponemos no nos lo detecta en el dom de la página de admin

    console.log('Inicializando el js de nutri');
    const editors = {};

    class FormEditor {
        constructor(containerSelector) {
            this.container = document.querySelector(containerSelector);
        }

        getEditableElements() {
            return this.container.querySelectorAll("input[name], select[name], textarea[name]");
        }

        loadData(data) {
            if (!data) return;
            for (const el of this.getEditableElements()) {
                const value = data[el.name];
                if (value === undefined) continue;

                if (el.type === 'checkbox') {
                    el.checked = ["1", "true", "sí"].includes(String(value).toLowerCase());
                } else {
                    el.value = value;
                }
            }
        }
    }
}
