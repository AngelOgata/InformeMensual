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


//Función para obtener los valores de los campos por sus IDs
//Recibe un array de IDs y un valor por defecto
function obtenerValoresCampos(ids = [], def = '') {
  const getValue = (id, d = def) => {
    const el = document.getElementById(id);
    return el?.value?.trim() || d;
  };

  const resultado = {};
  ids.forEach(id => {
    resultado[id] = getValue(id);
  });
  return resultado;
}


                    /* TOMAMOS TODOS LOS VALUES DE LOS CAMPOS. */

//Campos de médica. 
const camposMedica = [
    'total_medica_primera_vez',
    'total_medica_expedientes_pvez',
    'total_medica_subsecuentes',
    'total_medica_total_estudiantes',
    'total_medica_estudiantes_exito',
    'total_medica_referidos_cantidad',
    'total_medica_referidos_contrarreferencia',
    'total_medica_registro_grupales',
    'total_medica_asistencia_grupales',
    'total_medica_estudiantes_atendidos',
    'total_medica_covid_confirmados',
    'total_medica_covid_sospechosos',
    'total_medica_influenza_confirmados',
    'total_medica_influenza_sospechosos',
    'total_medica_estudiantes_descartados',
    'total_medica_no_criterios',
    'total_medica_ep_inscritos',
    'total_medica_ep_inscritos_pvez',
    'total_medica_ep_subsecuentes',
    'medica_total_registrados',
    'medica_total_asistencia'
];

//Btn para generar PDF de médica

const btnGenerarPDFMedica = document.getElementById("btnGenerarPDFMedica");

if (btnGenerarPDFMedica) {
    btnGenerarPDFMedica.addEventListener("click", (event) => {
        event.preventDefault();
        generarPDFMedica();
    });
} else {
    console.error("El botón btnGenerarPDFMedica no se encontró en el DOM.");
}

function generarPDFMedica() {
    

      const { jsPDF } = window.jspdf; // 👈 importante si usas la versión UMD
  const doc = new jsPDF();
  
    const valoresCamposMedica = obtenerValoresCampos(camposMedica);
    console.log("Campos de médica:", valoresCamposMedica);
    // Título
    doc.setFontSize(16);
    doc.text("Informe Área Médica", 105, 20, { align: "center" });

    // Subtítulo de la tabla
  doc.setFontSize(12);
  doc.text("Atención individual", 105, 30, { align: "center" });

  // Tabla hasta total_medica_referidos_contrarreferencia
  const tablaAtencionIndividual = [
    ["Primera vez", valoresCamposMedica.total_medica_primera_vez],
    ["Expedientes P.V.", valoresCamposMedica.total_medica_expedientes_pvez],
    ["Subsecuentes", valoresCamposMedica.total_medica_subsecuentes],
    ["Total estudiantes", valoresCamposMedica.total_medica_total_estudiantes],
    ["Estudiantes con éxito", valoresCamposMedica.total_medica_estudiantes_exito],
    [
      { content: "Referidos (cantidad)", rowSpan: 2 },
      valoresCamposMedica.total_medica_referidos_cantidad
    ],
    [
      valoresCamposMedica.total_medica_referidos_contrarreferencia
    ]
  ];

  doc.autoTable({
    body: tablaAtencionIndividual,
    startY: 35,
    theme: 'grid',
    bodyStyles: {
      lineColor: 0,
      lineWidth: 0.1,
    }
  });

  doc.save("informe_medica.pdf");
}

   // Generar PDFS

