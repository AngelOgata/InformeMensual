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

// Inicializamos el editor para el formulario de salud física
editors['salud_fisica'] = new FormEditor('.container');

// Mostrar fecha actual
function mostrarFechaActual() {
    const ahora = new Date();
    const opciones = { year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('fechaActual').textContent = ahora.toLocaleDateString('es-ES', opciones);
}

// Función para cargar datos desde el servidor
async function cargarInformeSaludFisica(fechain, fechafin) {
    try {
        const response = await fetch(`./php/conteo_fisica.php?fechain=${fechain}&fechafin=${fechafin}`);
        const texto = await response.text();
        console.log("Texto crudo recibido:", texto);

        const data = JSON.parse(texto);
        if (!data || !data.existe) {
            alert("No se encontró información para las fechas seleccionadas.");
            return;
        }

        if (data.salud_fisica) {
            editors['salud_fisica'].loadData(data.salud_fisica);
            editors['salud_fisica'].setupForExistingRecord();
        }

    } catch (error) {
        console.error("Error al obtener o parsear datos:", error);
        alert("Error al cargar la información. Por favor, inténtalo de nuevo.");
    }
}

// Manejador del botón buscar
document.getElementById("btnBuscar").addEventListener("click", async (event) => {
    event.preventDefault();

    const fechain = document.getElementById("fechainicio").value;
    const fechafin = document.getElementById("fechafin").value;

    if (!fechain || !fechafin) {
        alert("Por favor, selecciona ambas fechas.");
        return;
    }

    await cargarInformeSaludFisica(fechain, fechafin);
});

// Función para generar PDF
document.getElementById("descargar").addEventListener("click", function generarPDF() {
    // Obtener valores actuales del formulario
    const jspdf_fecha_inicio = document.getElementById('fechainicio').value; 
    const jspdf_fecha_fin = document.getElementById('fechafin').value; 
    
    // Atención Individual
    const jspdf_primera_vez = document.getElementById('primera_vez').value;
    const jspdf_expedientes = document.getElementById('expedientes').value;
    const jspdf_subs_estudiantes = document.getElementById('subs_estudiantes').value;
    const jspdf_subs_atenciones = document.getElementById('subs_atenciones').value;
    const jspdf_total_est = document.getElementById('total_est').value;
    const jspdf_total_atenciones = document.getElementById('total_atenciones').value;
    
    // Atención Grupal
    const jspdf_reg_grupal = document.getElementById('reg_grupal').value;
    const jspdf_asist_grupal = document.getElementById('asist_grupal').value;
    const jspdf_afi_calificados = document.getElementById('afi_calificados').value;
    
    // AFIS
    const jspdf_registrado = document.getElementById('registrado').value;
    const jspdf_afi_asist = document.getElementById('afi_asist').value;

    // Validar que haya datos
    if (!jspdf_primera_vez && !jspdf_expedientes && !jspdf_subs_estudiantes) {
        alert("No hay datos para generar el reporte. Realiza una búsqueda primero.");
        return;
    }

    // Generar el PDF
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Configuración del documento
    doc.setFontSize(12);
    doc.setTextColor(40);

    // Encabezado
    doc.setFontSize(16);
    doc.text('Informe Mensual - Área de Salud Física', 105, 15, { align: 'center' });
    doc.setFontSize(12);
    doc.text(`Período: ${jspdf_fecha_inicio} a ${jspdf_fecha_fin}`, 105, 22, { align: 'center' });
    
    // Sección 1: Atención Individual
    doc.setFontSize(14);
    doc.text('Atención Individual (Virtual o presencial)', 14, 35);
    doc.setFontSize(12);
    
    let yPos = 45;
    doc.text(`• Estudiantes atendidos por primera vez: ${jspdf_primera_vez}`, 20, yPos);
    yPos += 8;
    doc.text(`• Expedientes realizados de primera vez: ${jspdf_expedientes}`, 20, yPos);
    yPos += 8;
    doc.text(`• Estudiantes atendidos subsecuentemente: ${jspdf_subs_estudiantes}`, 20, yPos);
    yPos += 8;
    doc.text(`• Atenciones subsecuentes realizadas: ${jspdf_subs_atenciones}`, 20, yPos);
    yPos += 8;
    doc.text(`• Total de estudiantes atendidos: ${jspdf_total_est}`, 20, yPos);
    yPos += 8;
    doc.text(`• Total de atenciones: ${jspdf_total_atenciones}`, 20, yPos);
    yPos += 15;
    
    // Sección 2: Atención Grupal
    doc.setFontSize(14);
    doc.text('Atención Grupal (Virtual o presencial)', 14, yPos);
    doc.setFontSize(12);
    yPos += 10;
    doc.text(`• Estudiantes registrados a sesiones grupales: ${jspdf_reg_grupal}`, 20, yPos);
    yPos += 8;
    doc.text(`• Estudiantes asistentes a sesiones grupales: ${jspdf_asist_grupal}`, 20, yPos);
    yPos += 8;
    doc.text(`• Estudiantes que calificaron para AFI: ${jspdf_afi_calificados}`, 20, yPos);
    yPos += 15;
    
    // Sección 3: AFIS
    doc.setFontSize(14);
    doc.text('Recuento total de estudiantes (AFIS)', 14, yPos);
    doc.setFontSize(12);
    yPos += 10;
    doc.text(`• Estudiantes registrados: ${jspdf_registrado}`, 20, yPos);
    yPos += 8;
    doc.text(`• Asistentes: ${jspdf_afi_asist}`, 20, yPos);

    // Guardar el PDF
    const fechaReporte = new Date().toISOString().slice(0, 10);
    doc.save(`Informe_Salud_Fisica_${fechaReporte}.pdf`);
});

// Mostrar fecha al cargar la página
document.addEventListener('DOMContentLoaded', mostrarFechaActual);