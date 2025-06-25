// alerts.js
function mostrarExito(texto) {
  return Swal.fire({
    title: 'Éxito',
    text: texto,
    icon: 'success',
    confirmButtonText: 'OK',
  });
}

function mostrarError(texto) {
  return Swal.fire({
    title: 'Error',
    text: texto,
    icon: 'error',
    confirmButtonText: 'OK',
  });
}

function mostrarConfirmacion(texto) {
  return Swal.fire({
    title: '¿Los datos enviados son correctos?',
    text: texto,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Sí, continuar',
    cancelButtonText: 'Cancelar',
  });
}

// main.js
const botonConfirmar = document.getElementById('btn-confirmar');

botonConfirmar.addEventListener("click", async (event) => {
  event.preventDefault();

  const resultado = await mostrarConfirmacion("Verifica la información antes de continuar.");
  if (!resultado.isConfirmed) return;

  const form = document.getElementById("form-medica");
  const formData = new FormData(form);

  try {
    const respuesta = await fetch('./php-inserts/guardar_medica.php', {
      method: 'POST',
      body: formData,
    });
    const data = await respuesta.json();

    if (data.success) {
      await mostrarExito(data.message);
      cargarReporte();
    } else {
      await mostrarError(data.message || 'Hubo un error al guardar los datos');
    }
  } catch (error) {
      console.error('Error del fetch:', error);
    await mostrarError('No se pudo comunicar con el servidor. Reporta a personal de sistemas');
  }
});


//Imagenes 

const img = document.getElementById("miLogo");
const canvas = document.createElement("canvas");
canvas.width = img.naturalWidth;   // usa naturalWidth para la imagen original
canvas.height = img.naturalHeight; // usa naturalHeight para la imagen original
const ctx = canvas.getContext("2d");
ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
const logoPassword = canvas.toDataURL("image/png"); // aquí obtienes el base64

//Logo facultad
const imgFacultad = document.getElementById("miLogoFacultad");
const canvasFacultad = document.createElement("canvas");
canvasFacultad.width = imgFacultad.naturalWidth;
canvasFacultad.height = imgFacultad.naturalHeight;
const ctxFacultad = canvasFacultad.getContext("2d");
ctxFacultad.drawImage(imgFacultad, 0, 0);
const logoFacultad = canvasFacultad.toDataURL("image/png");

//Logo preventiva
const imgPreventiva = document.getElementById("miLogoPreventiva");
const canvasPreventiva = document.createElement("canvas");
canvasPreventiva.width = imgPreventiva.naturalWidth;
canvasPreventiva.height = imgPreventiva.naturalHeight;
const ctxPreventiva = canvasPreventiva.getContext("2d");
ctxPreventiva.drawImage(imgPreventiva, 0, 0);
const logoPreventiva = canvasPreventiva.toDataURL("image/png");

//Js.pdf


function cargarReporte() {
  const getValue = (id, def = 0) => {
    const el = document.getElementById(id);
    return el?.value || def;
  };

  //Recogemos todos los values de los inputs para mostrarlos en el pdf final

  const jspdf_fecha_inicio = getValue('fecha');




  //Atención individual (Virtual o presencial)
  const jspdf_primera_vez = getValue('medica_primera_vez');
  const jspdf_expedientes = getValue('medica_expedientes_pvez');
  const jspdf_subs_estudiantes = getValue('medica_subsecuentes');
  const jspdf_medica_total_estudiantes = getValue('medica_total_estudiantes');
  const jspdf_medica_estudiantes_exito = getValue('medica_estudiantes_exito');
  const jspdf_medica_referidos_cantidad = getValue('medica_referidos_cantidad');
  const jspdf_medica_referidos_area = getValue('medica_referidos_area');
  const jspdf_medica_referidos_contrarreferencia = getValue('medica_referidos_contrarreferencia');

  //Atención Grupal (Virtual o presencial)
  const jspdf_medica_registro_grupales = getValue('medica_registro_grupales');
  const jspdf_medica_asistencia_grupales = getValue('medica_asistencia_grupales');
  //Covid mas influenza
  const jspdf_medica_estudiantes_atendidos = getValue('medica_estudiantes_atendidos');
  const jspdf_medica_covid_confirmados = getValue('medica_covid_confirmados');
  const jspdf_medica_covid_sospechosos = getValue('medica_covid_sospechosos');
  const jspdf_medica_influenza_confirmados = getValue('medica_influenza_confirmados');
  const jspdf_medica_influenza_sospechosos = getValue('medica_influenza_sospechosos');
  const jspdf_medica_estudiantes_descartados = getValue('medica_estudiantes_descartados');
  const jspdf_medica_no_criterios = getValue('medica_no_criterios');
  
  //Entrega informada de preservativos
  const jspdf_medica_ep_inscritos = getValue('medica_ep_inscritos');
  const jspdf_medica_ep_inscritos_pvez = getValue('medica_ep_inscritos_pvez');
  const jspdf_medica_ep_subsecuentes = getValue('medica_ep_subsecuentes');

  //AFIS

  // Obtener todos los inputs por nombre
const fechas = document.getElementsByName("afi_fecha[]");
const nombres = document.getElementsByName("afi_nombre[]");
const registrados = document.getElementsByName("registrado[]");
const asistentes = document.getElementsByName("afi_asist[]");

//notas

const afiNotas = document.getElementById('afi_notas')?.value || 'Sin observaciones';


// Crear un array de objetos
const recorrerAfis = [];

for (let i = 0; i < fechas.length; i++) {
  recorrerAfis.push({
    fecha: fechas[i].value || '',
    nombre: nombres[i].value || '',
    registrados: registrados[i].value || '',
    asistentes: asistentes[i].value || ''
  });
}


console.log(recorrerAfis);


  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

//Imagenes
  
const pageWidth = doc.internal.pageSize.getWidth(); // usualmente 210 para A4
const imageWidth = 50;
const imageHeight = 20;

// Imagen izquierda (margen izquierdo)
const xLeft = 10;

// Imagen centrada
const xCenter = (pageWidth - imageWidth) / 2;

// Imagen derecha (margen derecho)
const xRight = pageWidth - imageWidth - 10;

// Todas a la misma altura (por ejemplo y=10)
const y = 5;

doc.addImage(logoPassword, 'PNG', xCenter, y, imageWidth, imageHeight);
doc.addImage(logoFacultad, 'PNG', xLeft, y, imageWidth, imageHeight);
doc.addImage(logoPreventiva, 'PNG', xRight + 25, y, imageWidth - 25, imageHeight);


  // Título centrado
  doc.setFontSize(16);
  doc.text("Informe mensual", 105, 36, { align: "center" }); //´+18

  // Subtítulo con área y fecha
  doc.setFontSize(12);
  doc.text(`Área: Atención médico-preventivo                                                                           Fecha: ${jspdf_fecha_inicio}`, 10, 40);

  doc.text("Atención individual (Virtual o presencial)", 105, 47, { align: "center" });
  // Tabla de atencionIndividual
const atencionIndividual = [
  ["Número de estudiantes atendidos por primera vez en el mes.", jspdf_primera_vez],
  ["Número de expedientes realizados de estudiantes de primera vez en el mes.", jspdf_expedientes],
  ["Número de estudiantes atendidos de manera subsecuente.", jspdf_subs_estudiantes],
  ["Total de estudiantes atendidos.", jspdf_medica_total_estudiantes],
  ["Número de estudiantes con éxito (cumplimiento de recomendaciones y mejoría de salud así como de objetivos)", jspdf_medica_estudiantes_exito],
  [
    { content: "Número de estudiantes y servicios a los que fueron referidos", rowSpan: 2 },
    jspdf_medica_referidos_cantidad
  ],
  [
    jspdf_medica_referidos_area
  ],
  ["Número de estudiantes referidos con contrarreferencia de diagnóstico.", jspdf_medica_referidos_contrarreferencia],
];

  doc.autoTable({
    body: atencionIndividual,
    startY: 48,
    theme: 'grid',
    bodyStyles: {
      lineColor: 0,      // color del borde (negro)
      lineWidth: 0.1     // grosor del borde
      
    }
  });

  doc.text("Atención Grupal (Virtual o presencial)", 105, 124, { align: "center" });

  // Tabla de atencionGrupal
  const atencionGrupal = [
    ["Número de estudiantes registrados a sesiones grupales:", jspdf_medica_registro_grupales],
    ["Número de estudiantes asistentes a sesiones grupales:", jspdf_medica_asistencia_grupales],
  ];

  doc.autoTable({
    body: atencionGrupal,
    startY: 125,
    theme: 'grid',
    bodyStyles: {
      lineColor: 0,      // color del borde (negro)
      lineWidth: 0.1     // grosor del borde
      
    }
  });

  doc.text("COVID + INFLUENZA", 105, 147, { align: "center" });

 const estudiantesAtendidos = [
    [{ content: "Número de estudiantes atendidos:", colSpan: 2 }, jspdf_medica_estudiantes_atendidos],
  ];
  const covidInfluenza = [
    [{ content: "COVID", rowSpan: 2, styles: { fontStyle: 'bold' } }, "Número de casos confirmados:", jspdf_medica_covid_confirmados],
    ["Número de casos sospechosos:", jspdf_medica_covid_sospechosos],
    [{ content: "INFLUENZA", rowSpan: 2, styles: { fontStyle: 'bold' } }, "Número de casos confirmados:", jspdf_medica_influenza_confirmados],
    ["Número de casos sospechosos:", jspdf_medica_influenza_sospechosos],
  ];

  const pieExtra = [
    [{ content: "Número de casos descartados:", colSpan: 2 }, jspdf_medica_estudiantes_descartados],
    [{ content: "Número de casos que no cumplieron criterios:", colSpan: 2 }, jspdf_medica_no_criterios],
  ];

  const tablaCovidInfluenza = [...estudiantesAtendidos, ...covidInfluenza, ...pieExtra];

  doc.autoTable({
    body: tablaCovidInfluenza,
      bodyStyles:{
     lineColor: 0,      // color del borde (negro)
    lineWidth: 0.1     // grosor del borde
    
  },
    startY: 148,
    theme: 'grid'
  });

  //Programa de entrega informada de preservativos
  doc.text("Programa de entrega informada de preservativos", 105, 208, { align: "center" });

  const entregaPreservativos = [
    ["Número de estudiantes inscritos al programa de entrega informada de preservativos:", jspdf_medica_ep_inscritos],
    ["Número de estudiantes inscritos al programa de entrega informada de preservativos por primera vez:", jspdf_medica_ep_inscritos_pvez],
    ["Número de estudiantes subsecuentes al programa de entrega informada de preservativos:", jspdf_medica_ep_subsecuentes], 
  ];

  doc.autoTable({
    body: entregaPreservativos,
      bodyStyles:{
     lineColor: 0,      // color del borde (negro)
    lineWidth: 0.1     // grosor del borde
    
  },
    startY: 210,
    theme: 'grid'
  });


  //AFIS

  doc.text("Registra tus AFIS", 105, 239, { align: "center" });


doc.autoTable({
  head: [["Fecha", "Nombre", "Registrados", "Asistentes"]],
   headStyles: {
    fillColor: 255,  // Color de fondo (verde azulado)
    textColor: 0,             // Texto blanco
    fontStyle: 'bold',
    halign: 'center',
    lineColor: 0,      // color del borde (negro)
    lineWidth: 0.1     // grosor del borde
    
  },
  startY: 241,
  theme: 'grid',
  body: recorrerAfis.map(afi => [afi.fecha, afi.nombre, afi.registrados, afi.asistentes]),
  bodyStyles:{
     lineColor: 0,      // color del borde (negro)
    lineWidth: 0.1     // grosor del borde
    
  }
});

doc.text(afiNotas?.trim() ? afiNotas : 'Sin observaciones', 10, 280, { maxWidth: 190 });



  doc.save(`informe_medica.pdf`);
}

