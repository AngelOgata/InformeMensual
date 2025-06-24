document.addEventListener("DOMContentLoaded", () => {
    inicializarNutricion();
});

function inicializarNutricion() {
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

        setupForExistingRecord() {
            this.container.dataset.existe = "true";
        }
    }

    const secciones = {
        nutricion: '.container',
        afis_nutricion: '.container',
        medica: '.container',
        afis_medica: '.container',
        fisica: '.container',
        afis_fisica: '.container',
        suma_informes: '.container',
        afis_totales: '.container',
    };

    for (const [clave, selector] of Object.entries(secciones)) {
        editors[clave] = new FormEditor(selector);
    }

    const btnBuscar = document.getElementById("btnBuscar");

    async function cargarInformeNutricion(fechain, fechafin) {
        try {
            const response = await fetch(`./php/conteo_nutri.php?fechain=${fechain}&fechafin=${fechafin}`);
            const texto = await response.text();
            console.log("Texto crudo recibido:", texto);

            const data = JSON.parse(texto);
            if (!data || !data.existe) {
                alert("No se encontró información.");
                return;
            }

            for (const clave in secciones) {
                if (data[clave]) {
                    console.log(`${clave} recibida:`, data[clave]);
                    editors[clave].loadData(data[clave]);
                    editors[clave].setupForExistingRecord();
                }
            }
        } catch (error) {
            console.error("Error al parsear JSON:", error);
            alert("Respuesta inválida del servidor.");
        }
    }

    btnBuscar.addEventListener("click", async (event) => {
        event.preventDefault();
        const fechain = document.getElementById("fechainicio").value;
        const fechafin = document.getElementById("fechafin").value;

        if (!fechain || !fechafin) {
            alert("Por favor, selecciona ambas fechas.");
            return;
        }

        await cargarInformeNutricion(fechain, fechafin);
    });
}

const btnBuscar = document.getElementById("buscar");
const botonSiguiente = document.getElementById("descargar");

    if (botonSiguiente) {
        botonSiguiente.addEventListener("click", function generarPDF() {
            const matricula = "123456"; // o toma el valor dinámicamente si es necesario

            // Obtener los valores en el momento del click
            const jspdf_fecha_inicio = document.getElementById('fechainicio').value;
            const jspdf_fecha_fin = document.getElementById('fechafin').value;
            const jspdf_primera_vez = document.getElementById('primera_vez').value;
            const jspdf_expedientes = document.getElementById('expedientes').value;
            const jspdf_subs_estudiantes = document.getElementById('subs_estudiantes').value;

            if (!matricula) {
                alert("Primero contesta el formulario");
                return;
            }

            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();

            doc.text(`Matrícula: ${matricula}`, 10, 10);
            doc.text(`Fecha de inicio: ${jspdf_fecha_inicio}`, 10, 20);
            doc.text(`Fecha de fin: ${jspdf_fecha_fin}`, 10, 30);

            const encabezados = [["Pregunta", "Cantidad"]];
            const datos = [
                ["¿Es la primera vez?", jspdf_primera_vez],
                ["¿Cuántos expedientes?", jspdf_expedientes],
                ["¿Cuántos estudiantes subsanaron?", jspdf_subs_estudiantes],
            ];

            doc.autoTable({
                head: encabezados,
                body: datos,
                startY: 40,
                theme: 'grid'
            });

            doc.save(`informe_${matricula}.pdf`);
        });
    }



    //Para lo de jspdf

