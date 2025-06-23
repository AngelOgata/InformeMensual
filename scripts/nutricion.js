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

const formNutricion = document.getElementById('form-nutricion');

formNutricion.addEventListener('submit', async (e) => {
  e.preventDefault();

  const resultado = await mostrarConfirmacion("Verifica la información antes de continuar.");
  if (!resultado.isConfirmed) return;

  const formData = new FormData(formNutricion);

  try {
    const respuesta = await fetch('./php-inserts/guardar_nutricion.php', {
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
