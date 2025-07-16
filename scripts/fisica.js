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
    'fisica_primera_vez',
    'fisica_expedientes_pvez',
    'fisica_subsecuentes',
    'fisica_estudiantes_exito',
    'fisica_total_est',

    'suma_pruebas_fisicas',
    'fisica_flexibilidad',
    'fisica_fuerza_muscular',
    'fisica_resistencia_fisica',

    'fisica_registro_sg',
    'fisica_asistencia_sg'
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
    await mostrarError("Por favor, completa todos los campos de Atención Individual, Pruebas Físicas y Atención Grupal. Si no hay datos que rellenar, escribe 0.");
    return;
  }

  const resultado = await mostrarConfirmacion("Verifica la información antes de continuar.");
  if (!resultado.isConfirmed) return;

  const form = document.getElementById("form-fisica");
  const formData = new FormData(form);

  try {
    const respuesta = await fetch('./php-inserts/guardar_fisica.php', {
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

function convertirImagenReducida(imgElement, maxWidth = 500) {
  const canvas = document.createElement("canvas");
  const scale = maxWidth / imgElement.naturalWidth;
  canvas.width = maxWidth;
  canvas.height = imgElement.naturalHeight * scale;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(imgElement, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/png", 0.7);
}

const logoPassword = convertirImagenReducida(document.getElementById("miLogo"));
const logoFacultad = convertirImagenReducida(document.getElementById("miLogoFacultad"));
const logoPreventiva = convertirImagenReducida(document.getElementById("miLogoPreventiva"));

function cargarReporte() {
  const getValue = (id, def = 0) => {
    const el = document.getElementById(id);
    return el?.value || def;
  };

  const jspdf_fecha_inicio = getValue('fecha');
  const jspdf_primera_vez = getValue('fisica_primera_vez');
  const jspdf_expedientes = getValue('fisica_expedientes_pvez');
  const jspdf_subs_estudiantes = getValue('fisica_subsecuentes');
  const jspdf_estudiantes_exito = getValue('fisica_estudiantes_exito');
  const jspdf_total_est = getValue('fisica_total_est');

  const jspdf_pruebas_fisicas = getValue('suma_pruebas_fisicas');
  const jspdf_flexibilidad = getValue('fisica_flexibilidad');
  const jspdf_fuerza_muscular = getValue('fisica_fuerza_muscular');
  const jspdf_resistencia_fisica = getValue('fisica_resistencia_fisica');

  const jspdf_registro_sg = getValue('fisica_registro_sg');
  const jspdf_asistencia_sg = getValue('fisica_asistencia_sg');

  const afiNotas = document.getElementById('fisica_notas')?.value || 'Sin observaciones';

  const fechas = document.getElementsByName("afi_fecha[]");
  const nombres = document.getElementsByName("afi_nombre[]");
  const registrados = document.getElementsByName("registrado[]");
  const asistentes = document.getElementsByName("afi_asist[]");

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

  doc.addImage(logoPassword, 'JPEG', xCenter, y, imageWidth, imageHeight);
  doc.addImage(logoFacultad, 'JPEG', xLeft, y, imageWidth, imageHeight);
  doc.addImage(logoPreventiva, 'JPEG', xRight + 25, y, imageWidth - 25, imageHeight);

  const fechaMesInput = jspdf_fecha_inicio + '-05';
  const fechaFormateada = jspdf_fecha_inicio
    ? new Date(fechaMesInput).toLocaleDateString('es-MX', {
        year: 'numeric',
        month: 'long'
      })
    : 'Fecha no especificada';

  doc.setFontSize(16);
  doc.text("Informe mensual", 105, 36, { align: "center" });

  doc.setFontSize(12);
  doc.text(`Área: salud Física                                                                                          Fecha: ${fechaFormateada}`, 10, 40);

  doc.text("Atención individual (Virtual o presencial)", 105, 45, { align: "center" });

  const atencionIndividual = [
    ["Estudiantes atendidos por primera vez en el mes", jspdf_primera_vez],
    ["Expedientes realizados de estudiantes de primera vez", jspdf_expedientes],
    ["Estudiantes atendidos de manera subsecuente", jspdf_subs_estudiantes],
    ["Estudiantes con éxito en cumplimiento de objetivos", jspdf_estudiantes_exito],
    ["Total de estudiantes atendidos", jspdf_total_est],
  ];

  doc.autoTable({
    body: atencionIndividual,
    startY: 50,
    theme: 'grid',
    bodyStyles: { lineColor: 0, lineWidth: 0.1 }
  });

  doc.text("Pruebas Físicas", 105, doc.lastAutoTable.finalY + 10, { align: "center" });

  const pruebasFisicas = [
    ["Total de pruebas realizadas con éxito", jspdf_pruebas_fisicas],
    ["Prueba de Flexibilidad", jspdf_flexibilidad],
    ["Prueba de Fuerza Muscular", jspdf_fuerza_muscular],
    ["Prueba de Resistencia Física", jspdf_resistencia_fisica],
  ];

  doc.autoTable({
    body: pruebasFisicas,
    startY: doc.lastAutoTable.finalY + 12,
    theme: 'grid',
    bodyStyles: { lineColor: 0, lineWidth: 0.1 }
  });

  doc.text("Atención Grupal (Virtual o presencial)", 105, doc.lastAutoTable.finalY + 10, { align: "center" });

  const grupales = [
    ["Estudiantes registrados a sesiones grupales", jspdf_registro_sg],
    ["Estudiantes asistentes a sesiones grupales", jspdf_asistencia_sg],
  ];

  doc.autoTable({
    body: grupales,
    startY: doc.lastAutoTable.finalY + 12,
    theme: 'grid',
    bodyStyles: { lineColor: 0, lineWidth: 0.1 }
  });

  doc.text("Registra tus AFIS", 105, doc.lastAutoTable.finalY + 10, { align: "center" });

  doc.autoTable({
    head: [["Fecha", "Nombre", "Registrados", "Asistentes"]],
    body: recorrerAfis.map(afi => [afi.fecha, afi.nombre, afi.registrados, afi.asistentes]),
    startY: doc.lastAutoTable.finalY + 12,
    theme: 'grid',
    headStyles: { fillColor: 255, textColor: 0, fontStyle: 'bold', halign: 'center', lineColor: 0, lineWidth: 0.1 },
    bodyStyles: { lineColor: 0, lineWidth: 0.1 }
  });

  doc.text(afiNotas?.trim() ? afiNotas : 'Sin observaciones', 10, doc.lastAutoTable.finalY + 10, { maxWidth: 190 });

  doc.save(`informe_fisica_${fechaFormateada}.pdf`);
}
