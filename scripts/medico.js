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
    title: 'Campos incompletos',
    text: texto,
    icon: 'warning',
    confirmButtonText: 'Entendido',
  });
}

function mostrarConfirmacion(texto) {
  return Swal.fire({
    title: '¿Los datos enviados son correctos?',
    text: texto,
    icon: 'question',
    showCancelButton: true,
    confirmButtonText: 'Sí, continuar',
    cancelButtonText: 'Cancelar',
  });
}

function validarSeccionesObligatorias() {
  const camposObligatorios = [
    // Atención Individual
    'medica_primera_vez',
    'medica_expedientes_pvez',
    'medica_subsecuentes',
    'medica_total_estudiantes',
    'medica_estudiantes_exito',
    'medica_referidos_cantidad',
    'medica_referidos_area',
    'medica_referidos_contrarreferencia',

    // Atención Grupal
    'medica_registro_grupales',
    'medica_asistencia_grupales',

    // COVID e INFLUENZA
    'medica_estudiantes_atendidos',
    'medica_covid_confirmados',
    'medica_covid_sospechosos',
    'medica_influenza_confirmados',
    'medica_influenza_sospechosos',
    'medica_estudiantes_descartados',
    'medica_no_criterios',

    // Programa de preservativos
    'medica_ep_inscritos',
    'medica_ep_inscritos_pvez',
    'medica_ep_subsecuentes'
  ];

  for (const id of camposObligatorios) {
    const campo = document.getElementById(id);
    if (!campo || campo.value.trim() === '') {
      return false;
    }
  }
  return true;
}

const botonConfirmar = document.getElementById('btn-confirmar');

botonConfirmar.addEventListener("click", async (event) => {
  event.preventDefault();

  if (!validarSeccionesObligatorias()) {
    await mostrarError("Por favor, completa todos los campos de Atención Individual, Atención Grupal, COVID + INFLUENZA y Programa de entrega informada de preservativos. Si no hay datos que ingresar, escribe 0.");
    return;
  }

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



// Función para reducir tamaño de imagen antes de convertirla
function convertirImagenReducida(imgElement, maxWidth = 500) {
  const canvas = document.createElement("canvas");
  const scale = maxWidth / imgElement.naturalWidth;
  canvas.width = maxWidth;
  canvas.height = imgElement.naturalHeight * scale;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(imgElement, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/png", 0.7); // 70% calidad
}

// Convertir logos a base64 reducido
const logoPassword = convertirImagenReducida(document.getElementById("miLogo"));
const logoFacultad = convertirImagenReducida(document.getElementById("miLogoFacultad"));
const logoPreventiva = convertirImagenReducida(document.getElementById("miLogoPreventiva"));

function cargarReporte() {
  const getValue = (id, def = 0) => {
    const el = document.getElementById(id);
    return el?.value || def;
  };

  const jspdf_fecha_inicio = getValue('fecha');
  const jspdf_primera_vez = getValue('medica_primera_vez');
  const jspdf_expedientes = getValue('medica_expedientes_pvez');
  const jspdf_subs_estudiantes = getValue('medica_subsecuentes');
  const jspdf_medica_total_estudiantes = getValue('medica_total_estudiantes');
  const jspdf_medica_estudiantes_exito = getValue('medica_estudiantes_exito');
  const jspdf_medica_referidos_cantidad = getValue('medica_referidos_cantidad');
  const jspdf_medica_referidos_area = getValue('medica_referidos_area');
  const jspdf_medica_referidos_contrarreferencia = getValue('medica_referidos_contrarreferencia');
  const jspdf_medica_registro_grupales = getValue('medica_registro_grupales');
  const jspdf_medica_asistencia_grupales = getValue('medica_asistencia_grupales');
  const jspdf_medica_estudiantes_atendidos = getValue('medica_estudiantes_atendidos');
  const jspdf_medica_covid_confirmados = getValue('medica_covid_confirmados');
  const jspdf_medica_covid_sospechosos = getValue('medica_covid_sospechosos');
  const jspdf_medica_influenza_confirmados = getValue('medica_influenza_confirmados');
  const jspdf_medica_influenza_sospechosos = getValue('medica_influenza_sospechosos');
  const jspdf_medica_estudiantes_descartados = getValue('medica_estudiantes_descartados');
  const jspdf_medica_no_criterios = getValue('medica_no_criterios');
  const jspdf_medica_ep_inscritos = getValue('medica_ep_inscritos');
  const jspdf_medica_ep_inscritos_pvez = getValue('medica_ep_inscritos_pvez');
  const jspdf_medica_ep_subsecuentes = getValue('medica_ep_subsecuentes');

  const fechas = document.getElementsByName("afi_fecha[]");
  const nombres = document.getElementsByName("afi_nombre[]");
  const registrados = document.getElementsByName("registrado[]");
  const asistentes = document.getElementsByName("afi_asist[]");

  const afiNotas = document.getElementById('afi_notas')?.value || 'Sin observaciones';
  const recorrerAfis = [];

  for (let i = 0; i < fechas.length; i++) {
    recorrerAfis.push({
      fecha: fechas[i].value || '',
      nombre: nombres[i].value || '',
      registrados: registrados[i].value || '',
      asistentes: asistentes[i].value || ''
    });
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  const pageWidth = doc.internal.pageSize.getWidth();
  const imageWidth = 50;
  const imageHeight = 20;

  const xLeft = 10;
  const xCenter = (pageWidth - imageWidth) / 2;
  const xRight = pageWidth - imageWidth - 10;
  const y = 5;

  doc.addImage(logoPassword, 'PNG', xCenter, y, imageWidth, imageHeight);
  doc.addImage(logoFacultad, 'PNG', xLeft, y, imageWidth, imageHeight);
  doc.addImage(logoPreventiva, 'PNG', xRight + 25, y, imageWidth - 25, imageHeight);

  doc.setFontSize(16);
  doc.text("Informe mensual", 105, 36, { align: "center" });


  // Supongamos que jspdf_fecha = "2025-07"
const fechaMesInput = jspdf_fecha_inicio + '-05'; // "2025-07-05"
const fechaFormateada = jspdf_fecha_inicio
  ? new Date(fechaMesInput).toLocaleDateString('es-MX', {
      year: 'numeric',
      month: 'long'
    })
  : 'Fecha no especificada';

// Resultado: "julio de 2025"
  doc.setFontSize(12);
  doc.text(`Área: Atención médico-preventivo                                                                     Fecha: ${fechaFormateada}`, 10, 40);

  doc.text("Atención individual (Virtual o presencial)", 105, 47, { align: "center" });
  const atencionIndividual = [
    ["Número de estudiantes atendidos por primera vez en el mes.", jspdf_primera_vez],
    ["Número de expedientes realizados de estudiantes de primera vez en el mes.", jspdf_expedientes],
    ["Número de estudiantes atendidos de manera subsecuente.", jspdf_subs_estudiantes],
    ["Total de estudiantes atendidos.", jspdf_medica_total_estudiantes],
    ["Número de estudiantes con éxito (cumplimiento de recomendaciones y mejoría de salud así como de objetivos)", jspdf_medica_estudiantes_exito],
    [{ content: "Número de estudiantes y servicios a los que fueron referidos", rowSpan: 2 }, jspdf_medica_referidos_cantidad],
    [jspdf_medica_referidos_area],
    ["Número de estudiantes referidos con contrarreferencia de diagnóstico.", jspdf_medica_referidos_contrarreferencia],
  ];

  doc.autoTable({
    body: atencionIndividual,
    startY: 48,
    theme: 'grid',
    bodyStyles: { lineColor: 0, lineWidth: 0.1 }
  });

  doc.text("Atención Grupal (Virtual o presencial)", 105, 124, { align: "center" });
  const atencionGrupal = [
    ["Número de estudiantes registrados a sesiones grupales:", jspdf_medica_registro_grupales],
    ["Número de estudiantes asistentes a sesiones grupales:", jspdf_medica_asistencia_grupales],
  ];
  doc.autoTable({
    body: atencionGrupal,
    startY: 125,
    theme: 'grid',
    bodyStyles: { lineColor: 0, lineWidth: 0.1 }
  });

  doc.text("COVID + INFLUENZA", 105, 147, { align: "center" });
  const estudiantesAtendidos = [[{ content: "Número de estudiantes atendidos:", colSpan: 2 }, jspdf_medica_estudiantes_atendidos]];
  const covidInfluenza = [
    [{ content: "COVID", rowSpan: 2 }, "Número de casos confirmados:", jspdf_medica_covid_confirmados],
    ["Número de casos sospechosos:", jspdf_medica_covid_sospechosos],
    [{ content: "INFLUENZA", rowSpan: 2 }, "Número de casos confirmados:", jspdf_medica_influenza_confirmados],
    ["Número de casos sospechosos:", jspdf_medica_influenza_sospechosos],
  ];
  const pieExtra = [
    [{ content: "Número de casos descartados:", colSpan: 2 }, jspdf_medica_estudiantes_descartados],
    [{ content: "Número de casos que no cumplieron criterios:", colSpan: 2 }, jspdf_medica_no_criterios],
  ];
  const tablaCovidInfluenza = [...estudiantesAtendidos, ...covidInfluenza, ...pieExtra];
  doc.autoTable({
    body: tablaCovidInfluenza,
    startY: 148,
    theme: 'grid',
    bodyStyles: { lineColor: 0, lineWidth: 0.1 }
  });

  doc.text("Programa de entrega informada de preservativos", 105, 208, { align: "center" });
  const entregaPreservativos = [
    ["Número de estudiantes inscritos al programa de entrega informada de preservativos:", jspdf_medica_ep_inscritos],
    ["Número de estudiantes inscritos por primera vez:", jspdf_medica_ep_inscritos_pvez],
    ["Número de estudiantes subsecuentes:", jspdf_medica_ep_subsecuentes],
  ];
  doc.autoTable({
    body: entregaPreservativos,
    startY: 210,
    theme: 'grid',
    bodyStyles: { lineColor: 0, lineWidth: 0.1 }
  });

  doc.text("Registra tus AFIS", 105, 239, { align: "center" });
  doc.autoTable({
    head: [["Fecha", "Nombre", "Registrados", "Asistentes"]],
    headStyles: {
      fillColor: 255,
      textColor: 0,
      fontStyle: 'bold',
      halign: 'center',
      lineColor: 0,
      lineWidth: 0.1
    },
    body: recorrerAfis.map(afi => [afi.fecha, afi.nombre, afi.registrados, afi.asistentes]),
    startY: 241,
    theme: 'grid',
    bodyStyles: { lineColor: 0, lineWidth: 0.1 }
  });

  doc.text(afiNotas?.trim() ? afiNotas : 'Sin observaciones', 10, 280, { maxWidth: 190 });

    doc.save(`informe_medica_${fechaFormateada}.pdf`); // Agregar fecha al nombre del archivo
}