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
editors['afis'] = new FormEditor('.container'); 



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
if (data.afis){
    console.log("AFIs recibidos:", data.afis);
    editors['afis'].loadData(data.afis); // ✅ aquí ya es un objeto con claves
    editors['afis'].setupForExistingRecord();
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
