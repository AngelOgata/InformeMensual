document.addEventListener("DOMContentLoaded", () => {
    const { jsPDF } = window.jspdf;

    // Función para reducir tamaño de imagen antes de convertirla
    function convertirImagenReducida(imgElement, maxWidth = 500) {
        if (!imgElement) return null;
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

    const btnBuscar = document.getElementById("btnBuscar");

    btnBuscar.addEventListener("click", () => {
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

        fetch("./php/update_medica.php?fechain=" + encodeURIComponent(fechaMes))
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

                console.log("datos ", data.datos);

                const info = data.datos[0];
                document.getElementById("medica_primera_vez").value = info.medica_primera_vez || 0;
                document.getElementById("medica_expedientes_pvez").value = info.medica_expedientes_pvez || 0;
                document.getElementById("medica_subsecuentes").value = info.medica_subsecuentes || 0;
                document.getElementById("medica_total_estudiantes").value = info.medica_total_estudiantes || 0;
                document.getElementById("medica_estudiantes_exito").value = info.medica_estudiantes_exito || 0;
                document.getElementById("medica_referidos_cantidad").value = info.medica_referidos_cantidad || 0;
                document.getElementById("medica_referidos_contrarreferencia").value = info.medica_referidos_contrarreferencia || 0;
                document.getElementById("medica_referidos_area").value = info.medica_referidos_area || 0;
                document.getElementById("medica_registro_grupales").value = info.medica_registro_grupales || 0;
                document.getElementById("medica_asistencia_grupales").value = info.medica_asistencia_grupales || 0;
                document.getElementById("medica_estudiantes_atendidos").value = info.medica_estudiantes_atendidos || 0;
                document.getElementById("medica_covid_confirmados").value = info.medica_covid_confirmados || 0;
                document.getElementById("medica_covid_sospechosos").value = info.medica_covid_sospechosos || 0;
                document.getElementById("medica_influenza_confirmados").value = info.medica_influenza_confirmados || 0;
                document.getElementById("medica_influenza_sospechosos").value = info.medica_influenza_sospechosos || 0;
                document.getElementById("medica_estudiantes_descartados").value = info.medica_estudiantes_descartados || 0;
                document.getElementById("medica_no_criterios").value = info.medica_no_criterios || 0;
                document.getElementById("medica_ep_inscritos").value = info.medica_ep_inscritos || 0;
                document.getElementById("medica_ep_inscritos_pvez").value = info.medica_ep_inscritos_pvez || 0;
                document.getElementById("medica_ep_subsecuentes").value = info.medica_ep_subsecuentes || 0;
                
                //AFIS
                document.getElementById("afi_fecha0").value = data.datos[0].afi_fecha || 0;
                document.getElementById("afi_fecha1").value = data.datos[1].afi_fecha || 0;
                document.getElementById("afi_fecha2").value = data.datos[2].afi_fecha || 0;
                document.getElementById("afi_nombre0").value = data.datos[0].afi_nombre || '';
                document.getElementById("afi_nombre1").value = data.datos[1].afi_nombre || '';
                document.getElementById("afi_nombre2").value = data.datos[2].afi_nombre || '';
                document.getElementById("registrado0").value = data.datos[0].registrado || '';
                document.getElementById("registrado1").value = data.datos[1].registrado || '';
                document.getElementById("registrado2").value = data.datos[2].registrado || '';
                document.getElementById("afi_asist0").value = data.datos[0].afi_asist || '';
                document.getElementById("afi_asist1").value = data.datos[1].afi_asist || ''; 
                document.getElementById("afi_asist2").value = data.datos[2].afi_asist || '';                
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

    const formulario = document.getElementById("form-med");
    formulario.addEventListener("submit", async (e) => {
        e.preventDefault();

        const fecha = document.getElementById("fechaMes").value;
        if (!fecha) {
            Swal.fire("Falta la fecha", "Selecciona una fecha antes de modificar", "warning");
            return;
        }

        // Mostrar confirmación antes de proceder
        const confirmacion = await Swal.fire({
            title: '¿Estás seguro?',
            text: "¿Deseas actualizar los datos y descargar el PDF?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#2eb6d8',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, actualizar y descargar PDF',
            cancelButtonText: 'Cancelar'
        });

        if (!confirmacion.isConfirmed) {
            return;
        }

        const formData = new FormData(formulario);

        try {
            const respuesta = await fetch("./php/actualizacion_medica.php", {
                method: "POST",
                body: formData
            });

            const resultado = await respuesta.json();

            if (!resultado.success) {
                Swal.fire("Error", resultado.error || "No se pudo actualizar la información", "error");
                return;
            }

            // Generación del PDF con nuevo diseño
            const doc = new jsPDF();

            // Configuración de márgenes y posiciones
            const pageWidth = doc.internal.pageSize.getWidth();
            const margin = 10;
            const imageWidth = 30;
            const imageHeight = 15;
            const yImages = 10;

            // Agregar logos
            if (logoFacultad) {
                doc.addImage(logoFacultad, "PNG", margin, yImages, imageWidth, imageHeight);
            }
            if (logoPassword) {
                doc.addImage(logoPassword, "PNG", (pageWidth - imageWidth) / 2, yImages, imageWidth, imageHeight);
            }
            if (logoPreventiva) {
                doc.addImage(logoPreventiva, "PNG", pageWidth - margin - imageWidth, yImages, imageWidth, imageHeight);
            }

            // Encabezado de texto
            doc.setFont("helvetica", "bold");
            const yHeader = yImages + imageHeight + 10;

            // Área a la izquierda
            doc.setFontSize(12);
            doc.text("Área: Atención Médico-Preventiva", margin, yHeader);

            // Título en el centro
            doc.setFontSize(16);
            doc.text("Informe mensual", pageWidth / 2, yHeader, { align: "center" });

            // Fecha a la derecha
            doc.setFontSize(12);
            doc.text(`Fecha: ${fecha}`, pageWidth - margin, yHeader, { align: "right" });

            // Posición inicial para el contenido
            const startY = yHeader + 10;

            // Obtener valores de los campos
            const valoresCamposMedica = {
                total_primera_vez: document.getElementById("medica_primera_vez").value,
                total_expedientes: document.getElementById("medica_expedientes_pvez").value,
                total_subsecuentes: document.getElementById("medica_subsecuentes").value,
                total_estudiantes: document.getElementById("medica_total_estudiantes").value,
                total_exito: document.getElementById("medica_estudiantes_exito").value,
                total_referidos: document.getElementById("medica_referidos_cantidad").value,
                total_contrarreferencia: document.getElementById("medica_referidos_contrarreferencia").value,
                total_referidos_area: document.getElementById("medica_referidos_area").value,
                total_registro_grupales: document.getElementById("medica_registro_grupales").value,
                total_asistencia_grupales: document.getElementById("medica_asistencia_grupales").value,
                total_estudiantes_atendidos: document.getElementById("medica_estudiantes_atendidos").value,
                total_covid_confirmados: document.getElementById("medica_covid_confirmados").value,
                total_covid_sospechosos: document.getElementById("medica_covid_sospechosos").value,
                total_influenza_confirmados: document.getElementById("medica_influenza_confirmados").value,
                total_influenza_sospechosos: document.getElementById("medica_influenza_sospechosos").value,
                total_estudiantes_descartados: document.getElementById("medica_estudiantes_descartados").value,
                total_no_criterios: document.getElementById("medica_no_criterios").value,
                total_ep_inscritos: document.getElementById("medica_ep_inscritos").value,
                total_ep_inscritos_pvez: document.getElementById("medica_ep_inscritos_pvez").value,
                total_ep_subsecuentes: document.getElementById("medica_ep_subsecuentes").value,
                total_registrados:
                    parseInt(document.getElementById("registrado0").value || 0) +
                    parseInt(document.getElementById("registrado1").value || 0) +
                    parseInt(document.getElementById("registrado2").value || 0),
                total_asistencia:
                    parseInt(document.getElementById("afi_asist0").value || 0) +
                    parseInt(document.getElementById("afi_asist1").value || 0) +
                    parseInt(document.getElementById("afi_asist2").value || 0),
            };

            // Tabla de atención individual
            doc.autoTable({
                body: [
                    ["Número de estudiantes atendidos por primera vez en el mes.", valoresCamposMedica.total_primera_vez],
                    ["Número de expedientes realizados de estudiantes de primera vez en el mes.", valoresCamposMedica.total_expedientes],
                    ["Número de estudiantes atendidos de manera subsecuente.", valoresCamposMedica.total_subsecuentes],
                    ["Total de estudiantes atendidos.", valoresCamposMedica.total_estudiantes],
                    ["Número de estudiantes con éxito (cumplimiento de recomendaciones y mejoría de salud así como de objetivos)", valoresCamposMedica.total_exito],
                ],
                startY: startY,
                theme: "grid",
                bodyStyles: { lineColor: 0, lineWidth: 0.1 },
            });

            // Referidos
            doc.text("Referidos médicos", pageWidth / 2, doc.lastAutoTable.finalY + 10, { align: "center" });

            doc.autoTable({
                body: [
                    ["Número de estudiantes referidos a otras áreas:", valoresCamposMedica.total_referidos],
                    ["Número de estudiantes con contrarreferencia:", valoresCamposMedica.total_contrarreferencia],
                    ["Área a la que fueron referidos:", valoresCamposMedica.total_referidos_area],
                ],
                startY: doc.lastAutoTable.finalY + 12,
                theme: "grid",
                bodyStyles: { lineColor: 0, lineWidth: 0.1 },
            });

            // Atención grupal
            doc.text("Atención Grupal (Virtual o presencial)", pageWidth / 2, doc.lastAutoTable.finalY + 10, { align: "center" });

            doc.autoTable({
                body: [
                    ["Número de estudiantes registrados a sesiones grupales:", valoresCamposMedica.total_registro_grupales],
                    ["Número de estudiantes asistentes a sesiones grupales:", valoresCamposMedica.total_asistencia_grupales],
                ],
                startY: doc.lastAutoTable.finalY + 12,
                theme: "grid",
                bodyStyles: { lineColor: 0, lineWidth: 0.1 },
            });

            // Vigilancia epidemiológica
            doc.text("Vigilancia epidemiológica", pageWidth / 2, doc.lastAutoTable.finalY + 10, { align: "center" });

            doc.autoTable({
                body: [
                    ["Estudiantes atendidos por vigilancia epidemiológica:", valoresCamposMedica.total_estudiantes_atendidos],
                    ["COVID-19 confirmados:", valoresCamposMedica.total_covid_confirmados],
                    ["COVID-19 sospechosos:", valoresCamposMedica.total_covid_sospechosos],
                    ["Influenza confirmados:", valoresCamposMedica.total_influenza_confirmados],
                    ["Influenza sospechosos:", valoresCamposMedica.total_influenza_sospechosos],
                    ["Estudiantes descartados:", valoresCamposMedica.total_estudiantes_descartados],
                    ["Estudiantes que no cumplen criterios:", valoresCamposMedica.total_no_criterios],
                ],
                startY: doc.lastAutoTable.finalY + 12,
                theme: "grid",
                bodyStyles: { lineColor: 0, lineWidth: 0.1 },
            });

            // Enfermedades prevalentes
            doc.text("Enfermedades prevalentes", pageWidth / 2, doc.lastAutoTable.finalY + 10, { align: "center" });

            doc.autoTable({
                body: [
                    ["Estudiantes inscritos en programa de enfermedades prevalentes:", valoresCamposMedica.total_ep_inscritos],
                    ["Estudiantes de primera vez en programa:", valoresCamposMedica.total_ep_inscritos_pvez],
                    ["Estudiantes subsecuentes en programa:", valoresCamposMedica.total_ep_subsecuentes],
                ],
                startY: doc.lastAutoTable.finalY + 12,
                theme: "grid",
                bodyStyles: { lineColor: 0, lineWidth: 0.1 },
            });

            // Registro de AFIS
            doc.text("AFIS", pageWidth / 2, doc.lastAutoTable.finalY + 10, { align: "center" });

            // Tabla de AFIS
            const afisData = [
                [
                    document.getElementById("afi_fecha0").value,
                    document.getElementById("afi_nombre0").value,
                    document.getElementById("registrado0").value,
                    document.getElementById("afi_asist0").value
                ],
                [
                    document.getElementById("afi_fecha1").value,
                    document.getElementById("afi_nombre1").value,
                    document.getElementById("registrado1").value,
                    document.getElementById("afi_asist1").value
                ],
                [
                    document.getElementById("afi_fecha2").value,
                    document.getElementById("afi_nombre2").value,
                    document.getElementById("registrado2").value,
                    document.getElementById("afi_asist2").value
                ]
            ];

            doc.autoTable({
                head: [['Fecha', 'Nombre', 'Registrados', 'Asistentes']],
                body: afisData,
                startY: doc.lastAutoTable.finalY + 12,
                headStyles: { 
                    fillColor: [0, 0, 0], // Negro
                    textColor: [255, 255, 255],
                    fontStyle: 'bold',
                    lineWidth: 0.3,
                    lineColor: [70, 130, 180]
                },
                bodyStyles: {
                    lineWidth: 0.2,
                    lineColor: [220, 220, 220],
                    textColor: [50, 50, 50]
                },
                alternateRowStyles: {
                    fillColor: [245, 245, 245]
                },
                margin: { top: 10 },
                tableLineColor: [70, 130, 180],
                tableLineWidth: 0.2
            });


            // Guardar PDF
            doc.save(`Informe_Medica_${fecha}.pdf`);

            // Mostrar mensaje de éxito
            Swal.fire({
                title: '¡Operación completada!',
                text: 'Los datos han sido actualizados y el PDF se ha descargado correctamente.',
                icon: 'success',
                confirmButtonText: 'Aceptar'
            });

        } catch (error) {
            console.error("Error al actualizar los datos:", error);
            Swal.fire("Error", "Hubo un problema al actualizar los datos", "error");
        }
    });
});
