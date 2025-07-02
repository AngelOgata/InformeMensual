// scripts/nutricion.js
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

const botonConfirmar = document.getElementById('btn-confirmar');

botonConfirmar.addEventListener("click", async (event) => {
  event.preventDefault();

  const resultado = await mostrarConfirmacion("Verifica la información antes de continuar.");
  if (!resultado.isConfirmed) return;

  const form = document.getElementById("form-nutricion");
  const formData = new FormData(form);

  try {
    const respuesta = await fetch('./php-inserts/guardar_nutricion.php', {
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

  const jspdf_fecha = getValue('fecha');
  const jspdf_primera_vez = getValue('primera_vez');
  const jspdf_expedientes = getValue('expedientes');
  const jspdf_subs_estudiantes = getValue('subs_estudiantes');
  const jspdf_total_est = getValue('total_est');
  const jspdf_exito = getValue('nutricion_estudiantes_exito');

  const jspdf_grupal_reg = getValue('reg_grupal');
  const jspdf_grupal_asist = getValue('asist_grupal');

  const afiNotas = document.getElementById('afi_notas')?.value || 'Sin observaciones';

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


 // Supongamos que jspdf_fecha = "2025-07"
const fechaMesInput = jspdf_fecha + '-05'; // "2025-07-01"
const fechaFormateada = jspdf_fecha
  ? new Date(fechaMesInput).toLocaleDateString('es-MX', {
      year: 'numeric',
      month: 'long'
    })
  : 'Fecha no especificada';

// Resultado: "julio de 2025"

  // Agregar encabezados con logos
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


  doc.setFontSize(16);
  doc.text("Informe mensual", 105, 36, { align: "center" });

  doc.setFontSize(12);
  doc.text(`Área: salud Nutricional                                                                                       Fecha: ${fechaFormateada}`, 10, 40);

  doc.text("Atención individual (Virtual o presencial)", 105, 47, { align: "center" });

  const atencionIndividual = [
    ["Número de estudiantes atendidos por primera vez en el mes.", jspdf_primera_vez],
    ["Número de expedientes realizados de estudiantes de primera vez en el mes.", jspdf_expedientes],
    ["Número de estudiantes atendidos de manera subsecuente.", jspdf_subs_estudiantes],
    ["Total de estudiantes atendidos.", jspdf_total_est],
    ["Número de estudiantes con éxito (cumplimiento de recomendaciones y mejoría de salud así como de objetivos)", jspdf_exito],
  ];

  doc.autoTable({
    body: atencionIndividual,
    startY: 48,
    theme: 'grid',
    bodyStyles: {
      lineColor: 0,
      lineWidth: 0.1
    }
  });

  doc.text("Atención Grupal (Virtual o presencial)", 105, doc.lastAutoTable.finalY + 10, { align: "center" });
  const atencionGrupal = [
    ["Número de estudiantes registrados a sesiones grupales:", jspdf_grupal_reg],
    ["Número de estudiantes asistentes a sesiones grupales:", jspdf_grupal_asist],
  ];

  doc.autoTable({
    body: atencionGrupal,
    startY: doc.lastAutoTable.finalY + 12,
    theme: 'grid',
    bodyStyles: {
      lineColor: 0,
      lineWidth: 0.1
    }
  });

  doc.text("Registra tus AFIS", 105, doc.lastAutoTable.finalY + 10, { align: "center" });
  doc.autoTable({
    head: [["Fecha", "Nombre", "Registrados", "Asistentes"]],
    startY: doc.lastAutoTable.finalY + 12,
    theme: 'grid',
    body: recorrerAfis.map(afi => [afi.fecha, afi.nombre, afi.registrados, afi.asistentes]),
    headStyles: {
      fillColor: 255,
      textColor: 0,
      fontStyle: 'bold',
      halign: 'center',
      lineColor: 0,
      lineWidth: 0.1
    },
    bodyStyles: {
      lineColor: 0,
      lineWidth: 0.1
    }
  });

  doc.text(afiNotas.trim() ? afiNotas : 'Sin observaciones', 10, doc.lastAutoTable.finalY + 10, { maxWidth: 190 });

  doc.save(`informe_nutricion_${fechaFormateada}.pdf`); // Agregar fecha al nombre del archivo
}

