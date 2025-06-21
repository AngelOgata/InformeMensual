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
    } else {
      await mostrarError(data.message || 'Hubo un error al guardar los datos');
    }
  } catch (error) {
    await mostrarError('No se pudo comunicar con el servidor. Reporta a personal de sistemas');
  }
});





//Js.pdf


function cargarReporte() {
  const getValue = (id, def = 0) => {
    const el = document.getElementById(id);
    return el?.value || def;
  };

  const jspdf_fecha_inicio = getValue('fechainicio', '2024-01-01');
  const jspdf_fecha_fin = getValue('fechafin', '2024-01-31');
  const jspdf_primera_vez = getValue('medica_primera_vez');
  const jspdf_expedientes = getValue('medica_expedientes_pvez');
  const jspdf_subs_estudiantes = getValue('medica_subsecuentes');
  const jspdf_medica_total_estudiante = getValue('medica_total_estudiante');
  const jspdf_medica_referidos_cantidad = getValue('medica_referidos_cantidad');
  const jspdf_medica_referidos_area = getValue('medica_referidos_area');
  const jspdf_medica_referidos_contrarreferencia = getValue('medica_referidos_contrarreferencia');

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  // Título centrado
  doc.setFontSize(16);
  doc.text("Informe mensual", 105, 15, { align: "center" });

  // Subtítulo con área y fecha
  doc.setFontSize(12);
  doc.text(`Área: Atención médico-preventivo                                                        Fecha: ${jspdf_fecha_inicio}`, 10, 25);

   doc.text("Atención individual (Virtual o presencial)", 105, 35, { align: "center" });
  // Tabla de datos
  const datos = [
    ["Número de estudiantes atendidos por primera vez en el mes.", jspdf_primera_vez],
    ["Número de expedientes realizados de estudiantes de primera vez en el mes.", jspdf_expedientes],
    ["Número de estudiantes atendidos de manera subsecuente.", jspdf_subs_estudiantes],
    ["Total de estudiantes atendidos.", jspdf_medica_total_estudiante],
    ["Número de estudiantes con éxito (cumplimiento de recomendaciones y mejoria de salud asi como de objetivos)", jspdf_medica_referidos_cantidad],
    ["Número de estudiantes y servicios a los que fueron referidos", jspdf_medica_referidos_area],
    ["Número de estudiantes referidos con contrarreferencia de diagnóstico.", jspdf_medica_referidos_contrarreferencia],
  ];

  doc.autoTable({
    body: datos,
    startY: 40,
    theme: 'grid'
  });

    doc.text("Atención Grupal (Virtual o presencial)", 105, 105, { align: "center" });


  doc.save(`informe_medica.pdf`);
}


cargarReporte();