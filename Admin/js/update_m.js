document.addEventListener("DOMContentLoaded", () => {
    const { jsPDF } = window.jspdf;

    // Función para reducir tamaño de imagen
    function convertirImagenReducida(imgElement, maxWidth = 500) {
        if (!imgElement) return null;
        const canvas = document.createElement("canvas");
        const scale = maxWidth / imgElement.naturalWidth;
        canvas.width = maxWidth;
        canvas.height = imgElement.naturalHeight * scale;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(imgElement, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL("image/png", 0.7);
    }

    // Convertir logos a base64 reducido
    const logoPassword = convertirImagenReducida(document.getElementById("miLogo"));
    const logoFacultad = convertirImagenReducida(document.getElementById("miLogoFacultad"));
    const logoPreventiva = convertirImagenReducida(document.getElementById("miLogoPreventiva"));

    const btnBuscar = document.getElementById("btnBuscar");

    function borrarCampos() {
        const campos = [
            "medica_primera_vez", "medica_expedientes_pvez", "medica_subsecuentes",
            "medica_total_estudiantes", "medica_estudiantes_exito", "medica_referidos_cantidad",
            "medica_referidos_contrarreferencia", "medica_referidos_area", "medica_registro_grupales",
            "medica_asistencia_grupales", "medica_estudiantes_atendidos", "medica_covid_confirmados",
            "medica_covid_sospechosos", "medica_influenza_confirmados", "medica_influenza_sospechosos",
            "medica_estudiantes_descartados", "medica_no_criterios", "medica_ep_inscritos",
            "medica_ep_inscritos_pvez", "medica_ep_subsecuentes", "afi_fecha0", "afi_fecha1", "afi_fecha2",
            "afi_nombre0", "afi_nombre1", "afi_nombre2", "registrado0", "registrado1", "registrado2",
            "afi_asist0", "afi_asist1", "afi_asist2"
        ];
        campos.forEach(campo => document.getElementById(campo).value = '');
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

                const info = data.datos[0];
                document.getElementById("medica_primera_vez").value = info.medica_primera_vez || 0;
                document.getElementById("medica_expedientes_pvez").value = info.medica_expedientes_pvez || 0;
                document.getElementById("medica_subsecuentes").value = info.medica_subsecuentes || 0;
                document.getElementById("medica_total_estudiantes").value = info.medica_total_estudiantes || 0;
                document.getElementById("medica_estudiantes_exito").value = info.medica_estudiantes_exito || 0;
                document.getElementById("medica_referidos_cantidad").value = info.medica_referidos_cantidad || 0;
                document.getElementById("medica_referidos_contrarreferencia").value = info.medica_referidos_contrarreferencia || 0;
                document.getElementById("medica_referidos_area").value = info.medica_referidos_area || '';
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

    const formulario = document.getElementById("form-med");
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
            confirmButtonColor: '#2eb6d8',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, actualizar y descargar PDF',
            cancelButtonText: 'Cancelar'
        });

        if (!confirmacion.isConfirmed) return;

        const formData = new FormData(formulario);

        try {
            const respuesta = await fetch("./php/actualizacion_medica.php", {
                method: "POST",
                body: formData
            });

            const resultado = await respuesta.json();
            if (!resultado.success) {
                Swal.fire("Error", resultado.error || "Error al actualizar", "error");
                return;
            }

            // Crear PDF compacto
            const doc = new jsPDF();
            const pageWidth = doc.internal.pageSize.getWidth(); // usualmente 210 para A4
            const imageWidth = 50;
            const imageHeight = 20;

            // Posicionamiento de imágenes
            const xLeft = 10;
            const xCenter = (pageWidth - imageWidth) / 2;
            const xRight = pageWidth - imageWidth - 10;
            const y = 5;

            // Agregar logos
            if (logoFacultad) doc.addImage(logoFacultad, 'PNG', xLeft, y, imageWidth, imageHeight);
            if (logoPassword) doc.addImage(logoPassword, 'PNG', xCenter, y, imageWidth, imageHeight);
            if (logoPreventiva) doc.addImage(logoPreventiva, 'PNG', xRight + 25, y, imageWidth - 25, imageHeight);

            // Obtener valores de los campos
            const valoresCamposMedica = {
                total_medica_primera_vez: document.getElementById("medica_primera_vez").value,
                total_medica_expedientes_pvez: document.getElementById("medica_expedientes_pvez").value,
                total_medica_subsecuentes: document.getElementById("medica_subsecuentes").value,
                total_medica_total_estudiantes: document.getElementById("medica_total_estudiantes").value,
                total_medica_estudiantes_exito: document.getElementById("medica_estudiantes_exito").value,
                total_medica_referidos_cantidad: document.getElementById("medica_referidos_cantidad").value,
                total_medica_referidos_contrarreferencia: document.getElementById("medica_referidos_contrarreferencia").value,
                total_medica_referidos_area: document.getElementById("medica_referidos_area").value || '',
                total_medica_registro_grupales: document.getElementById("medica_registro_grupales").value,
                total_medica_asistencia_grupales: document.getElementById("medica_asistencia_grupales").value,
                total_medica_estudiantes_atendidos: document.getElementById("medica_estudiantes_atendidos").value,
                total_medica_covid_confirmados: document.getElementById("medica_covid_confirmados").value,
                total_medica_covid_sospechosos: document.getElementById("medica_covid_sospechosos").value,
                total_medica_influenza_confirmados: document.getElementById("medica_influenza_confirmados").value,
                total_medica_influenza_sospechosos: document.getElementById("medica_influenza_sospechosos").value,
                total_medica_estudiantes_descartados: document.getElementById("medica_estudiantes_descartados").value,
                total_medica_no_criterios: document.getElementById("medica_no_criterios").value,
                total_medica_ep_inscritos: document.getElementById("medica_ep_inscritos").value,
                total_medica_ep_inscritos_pvez: document.getElementById("medica_ep_inscritos_pvez").value,
                total_medica_ep_subsecuentes: document.getElementById("medica_ep_subsecuentes").value,
                medica_total_registrados: parseInt(document.getElementById("registrado0").value || 0) + 
                                          parseInt(document.getElementById("registrado1").value || 0) + 
                                          parseInt(document.getElementById("registrado2").value || 0),
                medica_total_asistencia: parseInt(document.getElementById("afi_asist0").value || 0) + 
                                         parseInt(document.getElementById("afi_asist1").value || 0) + 
                                         parseInt(document.getElementById("afi_asist2").value || 0)
            };

            // Título principal
            doc.setFontSize(16);
            doc.text("Informe mensual", 105, 35, { align: "center" });

            // Área y fecha
            doc.setFontSize(12);
            doc.text(`Área: Atención Médico-Preventivo`, 15, 45);
            doc.text(`Fecha: ${fecha}`, pageWidth - 15, 45, { align: "right" });

            // Atención individual
            doc.setFontSize(12);
            doc.text("Atención individual (Virtual o presencial)", 105, 55, { align: "center" });

            const tablaAtencionIndividual = [
                ["Número de estudiantes atendidos por primera vez en el mes.", valoresCamposMedica.total_medica_primera_vez],
                ["Número de expedientes realizados de estudiantes de primera vez en el mes.", valoresCamposMedica.total_medica_expedientes_pvez],
                ["Número de estudiantes atendidos de manera subsecuente.", valoresCamposMedica.total_medica_subsecuentes],
                ["Total de estudiantes atendidos.", valoresCamposMedica.total_medica_total_estudiantes],
                ["Número de estudiantes con éxito (cumplimiento de recomendaciones y mejoria de salud asi como de objetivos)", valoresCamposMedica.total_medica_estudiantes_exito],
                [{ content: "Número de estudiantes y servicios a los que fueron referidos", rowSpan: 2 }, valoresCamposMedica.total_medica_referidos_cantidad],
                [valoresCamposMedica.total_medica_referidos_area],
                ["Número de estudiantes referidos con contrarreferencia de diagnóstico.", valoresCamposMedica.total_medica_referidos_contrarreferencia]
            ];

            doc.autoTable({
                body: tablaAtencionIndividual,
                startY: 57,
                theme: 'grid',
                styles: { fontSize: 9 },
                bodyStyles: {
                    lineColor: 0,
                    lineWidth: 0.1,
                }
            });

            // Atención grupal
            doc.text("Atención Grupal (Virtual o presencial)", 105, doc.previousAutoTable.finalY + 5, { align: "center" });

            const tablaAtencionGrupal = [
                ["Número de estudiantes registrados a sesiones grupales:", valoresCamposMedica.total_medica_registro_grupales],
                ["Número de estudiantes asistentes a sesiones grupales:", valoresCamposMedica.total_medica_asistencia_grupales]
            ];

            doc.autoTable({
                body: tablaAtencionGrupal,
                startY: doc.previousAutoTable.finalY + 7, 
                theme: 'grid',
                styles: { fontSize: 9 },
                bodyStyles: {
                    lineColor: 0,
                    lineWidth: 0.1,
                }
            });

            // COVID + INFLUENZA
            doc.text("COVID + INFLUENZA", 105, doc.previousAutoTable.finalY + 5, { align: "center" });

            const estudiantesAtendidosCovid = [
                [{ content: "Número de estudiantes atendidos:", colSpan: 2 }, valoresCamposMedica.total_medica_estudiantes_atendidos],
            ];

            const covidInfluenza = [
                [{ content: "COVID", rowSpan: 2, styles: { fontStyle: 'bold' } }, "Número de casos confirmados:", valoresCamposMedica.total_medica_covid_confirmados],
                ["Número de casos sospechosos:", valoresCamposMedica.total_medica_covid_sospechosos],
                [{ content: "INFLUENZA", rowSpan: 2, styles: { fontStyle: 'bold' } }, "Número de casos confirmados:", valoresCamposMedica.total_medica_influenza_confirmados],
                ["Número de casos sospechosos:", valoresCamposMedica.total_medica_influenza_sospechosos],
            ];

            const casos = [
                [{ content: "Número de casos descartados:", colSpan: 2 }, valoresCamposMedica.total_medica_estudiantes_descartados],
                [{ content: "Número de casos que no cumplieron criterios:", colSpan: 2 }, valoresCamposMedica.total_medica_no_criterios],
            ];

            const tablaCovidInfluenza = [...estudiantesAtendidosCovid, ...covidInfluenza, ...casos];

            doc.autoTable({
                body: tablaCovidInfluenza,
                startY: doc.previousAutoTable.finalY + 7,
                theme: 'grid',
                styles: { fontSize: 9 },
                bodyStyles: {
                    lineColor: 0,
                    lineWidth: 0.1,
                }
            });

            // Programa de preservativos
            doc.text("Programa de entrega informada de preservativos", 105, doc.previousAutoTable.finalY + 5, { align: "center" });

            const tablaPreservativos = [
                ["Número de estudiantes inscritos al programa:", valoresCamposMedica.total_medica_ep_inscritos],
                ["Número de estudiantes inscritos por primera vez:", valoresCamposMedica.total_medica_ep_inscritos_pvez],
                ["Número de estudiantes subsecuentes:", valoresCamposMedica.total_medica_ep_subsecuentes]
            ];

            doc.autoTable({
                body: tablaPreservativos,
                startY: doc.previousAutoTable.finalY + 7,
                theme: 'grid',
                styles: { fontSize: 9 },
                bodyStyles: {
                    lineColor: 0,
                    lineWidth: 0.1,
                }
            });

            // AFIS
            doc.text("AFIS", 105, doc.previousAutoTable.finalY + 5, { align: "center" });

            const tablaAfis = [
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
                body: tablaAfis,
                startY: doc.previousAutoTable.finalY + 7,
                theme: 'grid',
                styles: { fontSize: 9 },
                headStyles: { 
                    fillColor: [0, 0, 0],
                    textColor: [255, 255, 255],
                    fontStyle: 'bold'
                },
                bodyStyles: {
                    lineColor: 0,
                    lineWidth: 0.1,
                }
            });

            // Guardar PDF
            doc.save(`Informe_Medica_${fecha}.pdf`);

            Swal.fire({
                title: '¡PDF generado!',
                text: 'El informe se ha descargado correctamente.',
                icon: 'success',
                confirmButtonText: 'Aceptar'
            });

        } catch (error) {
            console.error("Error:", error);
            Swal.fire("Error", "Ocurrió un error al generar el PDF", "error");
        }
    });
});