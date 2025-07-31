document.addEventListener("DOMContentLoaded", () => {
    const { jsPDF } = window.jspdf;
    const btnBuscar = document.getElementById("btnBuscar");

        function borrarCampos() {
        const campos = [
            "fisica_primera_vez", "fisica_expedientes_pvez", "fisica_subsecuentes",
            "fisica_estudiantes_exito", "fisica_total_est", "suma_pruebas_fisicas",
            "fisica_flexibilidad", "fisica_fuerza_muscular", "fisica_resistencia_fisica",
            "fisica_registro_sg", "fisica_asistencia_sg",
            "afi_fecha0", "afi_fecha1", "afi_fecha2",
            "afi_nombre0", "afi_nombre1", "afi_nombre2",
            "registrado0", "registrado1", "registrado2",
            "afi_asist0", "afi_asist1", "afi_asist2"
        ];
        campos.forEach(campo => document.getElementById(campo).value = '');

    }

    // Función para imágenes de alta calidad
    function convertirImagenReducida(imgElement, maxWidth = 500) {
        if (!imgElement || !imgElement.complete || !imgElement.naturalWidth) {
            console.error("Elemento de imagen no válido o no cargado");
            return null;
        }
        
        try {
            const canvas = document.createElement("canvas");
            const scale = maxWidth / imgElement.naturalWidth;
            canvas.width = maxWidth;
            canvas.height = imgElement.naturalHeight * scale;
            const ctx = canvas.getContext("2d");
            
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(imgElement, 0, 0, canvas.width, canvas.height);
            return canvas.toDataURL("image/png", 1.0);
        } catch (error) {
            console.error("Error al procesar imagen:", error);
            return null;
        }
    }

    // Convertir logos
    let logoPassword, logoFacultad, logoPreventiva;
    try {
        logoPassword = convertirImagenReducida(document.getElementById("miLogo"));
        logoFacultad = convertirImagenReducida(document.getElementById("miLogoFacultad"));
        logoPreventiva = convertirImagenReducida(document.getElementById("miLogoPreventiva"));
    } catch (error) {
        console.error("Error al cargar logos:", error);
    }

    btnBuscar.addEventListener("click", () => {
        borrarCampos(); // Limpiar campos antes de buscar
        const fechaMes = document.getElementById("fechaMes").value;

        if (!fechaMes) {
            Swal.fire({
                icon: 'warning',
                title: 'Selecciona una fecha',
                text: 'Debes seleccionar un mes antes de buscar.',
                confirmButtonText: 'Ok'
            });
            return;
        }

        fetch("./php/update_fisica.php?fechain=" + encodeURIComponent(fechaMes))
            .then(response => response.json())
            .then(data => {
                if (!data.success) {
                    Swal.fire({
                        icon: 'info',
                        title: 'Sin resultados',
                        text: data.error || 'No hay datos para esa fecha.'
                    });
                    return;
                }

                const info = data.datos[0] || {};
                
                // Campos de física
                document.getElementById("fisica_primera_vez").value = info.fisica_primera_vez || 0;
                document.getElementById("fisica_expedientes_pvez").value = info.fisica_expedientes_pvez || 0;
                document.getElementById("fisica_subsecuentes").value = info.fisica_subsecuentes || 0;
                document.getElementById("fisica_estudiantes_exito").value = info.fisica_estudiantes_exito || 0;
                document.getElementById("fisica_total_est").value = info.fisica_total_est || 0;
                document.getElementById("suma_pruebas_fisicas").value = info.suma_pruebas_fisicas || 0;
                document.getElementById("fisica_flexibilidad").value = info.fisica_flexibilidad || 0;
                document.getElementById("fisica_fuerza_muscular").value = info.fisica_fuerza_muscular || 0;
                document.getElementById("fisica_resistencia_fisica").value = info.fisica_resistencia_fisica || 0;
                document.getElementById("fisica_registro_sg").value = info.fisica_registro_sg || 0;
                document.getElementById("fisica_asistencia_sg").value = info.fisica_asistencia_sg || 0;
                
                // AFIS
                document.getElementById("afi_fecha0").value = data.datos[0]?.afi_fecha || '';
                document.getElementById("afi_fecha1").value = data.datos[1]?.afi_fecha || '';
                document.getElementById("afi_fecha2").value = data.datos[2]?.afi_fecha || '';
                document.getElementById("afi_nombre0").value = data.datos[0]?.afi_nombre || '';
                document.getElementById("afi_nombre1").value = data.datos[1]?.afi_nombre || '';
                document.getElementById("afi_nombre2").value = data.datos[2]?.afi_nombre || '';
                document.getElementById("registrado0").value = data.datos[0]?.registrado || '';
                document.getElementById("registrado1").value = data.datos[1]?.registrado || '';
                document.getElementById("registrado2").value = data.datos[2]?.registrado || '';
                document.getElementById("afi_asist0").value = data.datos[0]?.afi_asist || '';
                document.getElementById("afi_asist1").value = data.datos[1]?.afi_asist || '';
                document.getElementById("afi_asist2").value = data.datos[2]?.afi_asist || '';
            })
            .catch(error => {
                console.error("Error al obtener los datos:", error);
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'Hubo un problema al obtener los datos.'
                });
            });
    });

    const formulario = document.getElementById("form-fisica");
    formulario.addEventListener("submit", async (e) => {
        e.preventDefault();

        const fecha = document.getElementById("fechaMes").value;
        if (!fecha) {
            Swal.fire("Falta la fecha", "Selecciona una fecha antes de modificar", "warning");
            return;
        }

        const confirmacion = await Swal.fire({
            title: '¿Estás seguro?',
            text: "¿Deseas actualizar los datos y descargar el PDF?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#ff914B',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, actualizar y descargar PDF',
            cancelButtonText: 'Cancelar'
        });

        if (!confirmacion.isConfirmed) return;

        const formData = new FormData(formulario);

        try {
            const respuesta = await fetch("./php/actualizacion_fisica.php", {
                method: "POST",
                body: formData
            });

            const resultado = await respuesta.json();
            if (!resultado.success) {
                throw new Error(resultado.error || "Error al actualizar");
            }

            // Crear PDF con formato mejorado
            const doc = new jsPDF();
            const pageWidth = doc.internal.pageSize.getWidth();
            const margin = 10;
            const imageWidth = 50;
            const imageHeight = 20;

            // Posicionamiento de imágenes
            const y = 5;
            const xLeft = margin;
            const xCenter = (pageWidth - imageWidth) / 2;
            const xRight = pageWidth - imageWidth - margin;

            // Añadir logos
            doc.addImage(logoFacultad, 'PNG', xLeft, y, imageWidth, imageHeight);
            doc.addImage(logoPassword, 'PNG', xCenter, y, imageWidth, imageHeight);
            doc.addImage(logoPreventiva, 'PNG', xRight + 25, y, imageWidth - 25, imageHeight);

            // Título principal
            doc.setFont("helvetica", "bold");
            doc.setFontSize(16);
            doc.text("Informe mensual", pageWidth / 2, 35, { align: "center" });

            // Área y fecha
            doc.setFontSize(12);
            doc.text(`Área: Salud Fisica`, 15, 45);
            doc.text(`Fecha: ${fecha}`, pageWidth - 15, 45, { align: "right" });

            let currentY = 55;

            // 1. Atención individual
            doc.setFontSize(12);
            doc.setFont("helvetica", "bold");
            doc.text("Atención individual (Virtual o presencial)", pageWidth / 2, currentY, { align: "center" });
            currentY += 10;

            const tablaAtencionIndividual = [
                ["Estudiantes atendidos por primera vez en el mes", document.getElementById("fisica_primera_vez").value || 0],
                ["Expedientes realizados de estudiantes de primera vez", document.getElementById("fisica_expedientes_pvez").value || 0],
                ["Estudiantes atendidos de manera subsecuente", document.getElementById("fisica_subsecuentes").value || 0],
                ["Estudiantes con éxito en cumplimiento de objetivos", document.getElementById("fisica_estudiantes_exito").value || 0],
                ["Total de estudiantes atendidos", document.getElementById("fisica_total_est").value || 0]
            ];

            doc.autoTable({
                body: tablaAtencionIndividual,
                startY: currentY,
                theme: 'grid',
                bodyStyles: {
                    lineColor: 0,
                    lineWidth: 0.1,
                },
                columnStyles: {
                    0: { cellWidth: 'auto', fontStyle: 'bold' },
                    1: { cellWidth: 30 }
                }
            });
            currentY = doc.lastAutoTable.finalY + 10;

            // 2. Pruebas físicas
            doc.setFont("helvetica", "bold");
            doc.text("Pruebas Físicas", pageWidth / 2, currentY, { align: "center" });
            currentY += 10;

            const tablaPruebasFisicas = [
                ["Total de pruebas realizadas con éxito", document.getElementById("suma_pruebas_fisicas").value || 0],
                ["Pruebas de flexibilidad realizadas", document.getElementById("fisica_flexibilidad").value || 0],
                ["Pruebas de fuerza muscular realizadas", document.getElementById("fisica_fuerza_muscular").value || 0],
                ["Pruebas de resistencia física realizadas", document.getElementById("fisica_resistencia_fisica").value || 0]
            ];

            doc.autoTable({
                body: tablaPruebasFisicas,
                startY: currentY,
                theme: 'grid',
                bodyStyles: {
                    lineColor: 0,
                    lineWidth: 0.1,
                },
                columnStyles: {
                    0: { cellWidth: 'auto', fontStyle: 'bold' },
                    1: { cellWidth: 30 }
                }
            });
            currentY = doc.lastAutoTable.finalY + 10;

            // 3. Atención Grupal
            doc.setFont("helvetica", "bold");
            doc.text("Atención Grupal(Virtual o presencial)", pageWidth / 2, currentY, { align: "center" });
            currentY += 10;

            const tablaAtencionGrupal = [
                ["Estudiantes registrados a sesiones grupales", document.getElementById("fisica_registro_sg").value || 0],
                ["Estudiantes asistentes a sesiones grupales", document.getElementById("fisica_asistencia_sg").value || 0]
            ];

            doc.autoTable({
                body: tablaAtencionGrupal,
                startY: currentY,
                theme: 'grid',
                bodyStyles: {
                    lineColor: 0,
                    lineWidth: 0.1,
                },
                columnStyles: {
                    0: { cellWidth: 'auto', fontStyle: 'bold' },
                    1: { cellWidth: 30 }
                }
            });
            currentY = doc.lastAutoTable.finalY + 10;

            // 4. AFIS
            doc.setFont("helvetica", "bold");
            doc.text("AFIS", pageWidth / 2, currentY, { align: "center" });
            currentY += 10;

            const tablaAfis = [];
            for (let i = 0; i < 3; i++) {
                tablaAfis.push([
                    document.getElementById(`afi_fecha${i}`).value || '',
                    document.getElementById(`afi_nombre${i}`).value || '',
                    document.getElementById(`registrado${i}`).value || '',
                    document.getElementById(`afi_asist${i}`).value || ''
                ]);
            }

            doc.autoTable({
                head: [['Fecha', 'Nombre', 'Registrados', 'Asistentes']],
                body: tablaAfis,
                startY: currentY,
                theme: 'grid',
                headStyles: { 
                    fillColor: [0, 0, 0],
                    textColor: [255, 255, 255],
                    fontStyle: 'bold'
                },
                bodyStyles: {
                    lineColor: 0,
                    lineWidth: 0.1,
                },
                columnStyles: {
                    0: { cellWidth: 25 },
                    1: { cellWidth: 'auto' },
                    2: { cellWidth: 25 },
                    3: { cellWidth: 25 }
                }
            });

            // Guardar PDF
            doc.save(`Informe_Fisica_${fecha}.pdf`);

            Swal.fire({
                title: '¡PDF generado!',
                text: 'El informe de área física se ha descargado correctamente.',
                icon: 'success',
                confirmButtonText: 'Aceptar'
            });

        } catch (error) {
            console.error("Error en el proceso completo:", error);
            Swal.fire({
                title: 'Error',
                text: error.message || 'Ocurrió un error al generar el PDF',
                icon: 'error'
            });
        }
    });
});