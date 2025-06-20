document.addEventListener("DOMContentLoaded", () => {
    inicializarNutricion();
});

function inicializarNutricion(){
    console.log('Inicializando el js de nutri')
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

        const elements = this.getEditableElements();
        elements.forEach(el => {
            if (el.name in data) {
                if (el.type === 'checkbox') {
                    el.checked = ["1", "true", "sí"].includes(String(data[el.name]).toLowerCase());
                } else {
                    el.value = data[el.name];
                }
            }
        });
    }

    setupForExistingRecord() {
        this.container.dataset.existe = "true";
    }
}

editors['nutricion'] = new FormEditor('.container'); // Usa el selector correcto del contenedor
editors['afis_nutricion'] = new FormEditor('.container'); 
editors['medica'] = new FormEditor('container');
editors['afis_medica'] = new FormEditor('.container'); 



const btnInicio = document.getElementById("fechainicio").value;
const btnFin = document.getElementById("fechafin").value;



async function cargarInformeNutricion(fechain, fechafin) {
    const response = await fetch(`./php/conteo_nutri.php?fechain=${fechain}&fechafin=${fechafin}`);
    const texto = await response.text(); // 👈 primero obtenemos el texto sin parsear
    console.log("Texto crudo recibido:", texto); // 👈 VE qué está llegando

    try {
        const data = JSON.parse(texto); // 👈 luego lo intentamos parsear
        if (!data || !data.existe) {
            alert("No se encontró información.");
            return;
        }

        if (data.nutricion) {
    editors['nutricion'].loadData(data.nutricion); // ✅ aquí ya es un objeto con claves
    editors['nutricion'].setupForExistingRecord();
}
if (data.afis_nutricion){
    console.log("AFIs recibidos:", data.afis_nutricion);
    editors['afis_nutricion'].loadData(data.afis_nutricion); // ✅ aquí ya es un objeto con claves
    editors['afis_nutricion'].setupForExistingRecord();
}


   if (data.medica) {
    editors['nutricion'].loadData(data.medica); // ✅ aquí ya es un objeto con claves
    editors['nutricion'].setupForExistingRecord();
}
if (data.afis_medica){
    console.log("AFIs recibidos:", data.afis_medica);
    editors['afis_medica'].loadData(data.afis_medica); // ✅ aquí ya es un objeto con claves
    editors['afis_medica'].setupForExistingRecord();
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


const campoFechas = document.getElementById('fechaActual');

if (campoFechas) {
    

}

const botonSiguiente = document.getElementById("descargar");

if (botonSiguiente) {
    botonSiguiente.addEventListener("click", function generarPDF() {
        const matricula = "123456"; // o toma el valor dinámicamente si es necesario

        // Obtener los valores en el momento del click
        const jspdf_fecha_inicio  = document.getElementById('fechainicio').value; 
        const jspdf_fecha_fin     = document.getElementById('fechafin').value; 
        const jspdf_primera_vez   = document.getElementById('primera_vez').value; 
        const jspdf_expedientes   = document.getElementById('expedientes').value;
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

}
