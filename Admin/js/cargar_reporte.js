function cargarReporte(archivo) {
  fetch(archivo)
    .then(response => {
      if (!response.ok) throw new Error('Error al cargar el reporte');
      return response.text();
    })
    .then(html => {
      document.getElementById('container').innerHTML = html;
         // Aquí ya está el DOM cargado, puedes acceder a los elementos
      inicializarNutricion(); // ✅ Tu función personalizada
    })
    .catch(error => {
      document.getElementById('container').innerHTML = `<p>Error al cargar: ${error.message}</p>`;
    });
}

// Cargar un reporte por defecto si quieres
window.onload = () => {
  document.getElementById('container').innerHTML = `<p>Seleccione una área para visualizar el concentrado de informes </p>`;
};




