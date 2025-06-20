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
    } else {
      await mostrarError(data.message || 'Hubo un error al guardar los datos');
    }
  } catch (error) {
    await mostrarError('No se pudo comunicar con el servidor. Reporta a personal de sistemas');
  }
});
