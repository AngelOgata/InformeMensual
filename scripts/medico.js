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

