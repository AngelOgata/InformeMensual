// Asegúrate de tener SweetAlert2 cargado
// <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>

document.getElementById("btnBuscar").addEventListener("click", function () {
    const fecha = document.getElementById("fechaMes").value;

    if (!fecha) {
        Swal.fire({
            icon: 'warning',
            title: 'Fecha requerida',
            text: 'Por favor, selecciona un mes.',
            confirmButtonText: 'Entendido'
        });
        return;
    }

    fetch(`../php/update_nutricion.php?fechain=${fecha}`)
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                const d = data.datos[0];
                document.getElementById("medica_primera_vez").value = d.primera_vez;
                document.getElementById("medica_expedientes_pvez").value = d.expedientes;
                document.getElementById("medica_subsecuentes").value = d.subs_estudiantes;
                document.getElementById("medica_total_estudiantes").value = d.total_est;
                document.getElementById("medica_estudiantes_exito").value = d.nutricion_estudiantes_exito;
                document.getElementById("medica_registro_grupales").value = d.reg_grupal;
                document.getElementById("medica_asistencia_grupales").value = d.asist_grupal;
                // Aquí continúas con más campos si necesitas
            } else {
                Swal.fire({
                    icon: 'info',
                    title: 'Sin datos',
                    text: data.error
                });
            }
        })
        .catch(err => {
            console.error('Error al obtener los datos:', err);
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Hubo un problema al cargar los datos.'
            });
        });
});

document.getElementById("descargar").addEventListener("click", function () {
    Swal.fire({
        title: '¿Estás seguro?',
        text: "¿Deseas guardar los cambios realizados?",
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Sí, guardar',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            // Aquí se puede hacer el fetch POST para guardar cambios
            Swal.fire('¡Guardado!', 'Los datos fueron modificados.', 'success');
        }
    });
});
