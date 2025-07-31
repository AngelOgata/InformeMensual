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
            function borrarCampos() {
        const campos = [
            "primera_vez", "expedientes", "subs_estudiantes", "total_est",
            "nutricion_estudiantes_exito", "total_sesiones", "inbody_pruebas_totales",
            "tipo_obeso_sarcopenico", "tipo_obeso", "tipo_atletico",
            "tipo_equilibrado", "tipo_otro", "reg_grupal", "asist_grupal",
            "afi_fecha0", "afi_fecha1", "afi_fecha2",
            "afi_nombre0", "afi_nombre1", "afi_nombre2",
            "registrado0", "registrado1", "registrado2",
            "afi_asist0", "afi_asist1", "afi_asist2"
        ];
        campos.forEach(campo => document.getElementById(campo).value = '');

    }

    btnBuscar.addEventListener("click", () => {
        borrarCampos();// Limpiar campos antes de buscar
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

        fetch("./php/update_nutricion.php?fechain=" + encodeURIComponent(fechaMes))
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
                document.getElementById("primera_vez").value = info.primera_vez || 0;
                document.getElementById("expedientes").value = info.expedientes || 0;
                document.getElementById("subs_estudiantes").value = info.subs_estudiantes || 0;
                document.getElementById("total_est").value = info.total_est || 0;
                document.getElementById("nutricion_estudiantes_exito").value = info.nutricion_estudiantes_exito || 0;
                document.getElementById("total_sesiones").value = info.total_sesiones || 0;
                document.getElementById("inbody_pruebas_totales").value = info.inbody_pruebas_totales || 0;
                document.getElementById("tipo_obeso_sarcopenico").value = info.tipo_obeso_sarcopenico || 0;
                document.getElementById("tipo_obeso").value = info.tipo_obeso || 0;
                document.getElementById("tipo_atletico").value = info.tipo_atletico || 0;
                document.getElementById("tipo_equilibrado").value = info.tipo_equilibrado || 0;
                document.getElementById("tipo_otro").value = info.tipo_otro || 0;
                document.getElementById("reg_grupal").value = info.reg_grupal || 0;
                document.getElementById("asist_grupal").value = info.asist_grupal || 0;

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

    const formulario = document.getElementById("form-nut");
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
            confirmButtonColor: '#2ebe24ff',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, actualizar y descargar PDF',
            cancelButtonText: 'Cancelar'
        });

        if (!confirmacion.isConfirmed) {
            return;
        }

        const formData = new FormData(formulario);

        try {
            const respuesta = await fetch("./php/actualizacion_nutri.php", {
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
            doc.text("Área: Salud Nutricional", margin, yHeader);

            // Título en el centro
            doc.setFontSize(16);
            doc.text("Informe mensual", pageWidth / 2, yHeader, { align: "center" });

            // Fecha a la derecha
            doc.setFontSize(12);
            doc.text(`Fecha: ${fecha}`, pageWidth - margin, yHeader, { align: "right" });

            // Posición inicial para el contenido
            const startY = yHeader + 10;

            // Obtener valores de los campos
            const valoresCamposNutricion = {
                total_primera_vez: document.getElementById("primera_vez").value,
                total_expedientes: document.getElementById("expedientes").value,
                total_subs_estudiantes: document.getElementById("subs_estudiantes").value,
                total_total_est: document.getElementById("total_est").value,
                total_nutricion_estudiantes_exito: document.getElementById("nutricion_estudiantes_exito").value,
                total_total_sesiones: document.getElementById("total_sesiones").value,
                inbody_pruebas_totales: document.getElementById("inbody_pruebas_totales").value,
                total_reg_grupal: document.getElementById("reg_grupal").value,
                total_asist_grupal: document.getElementById("asist_grupal").value,
                total_tipo_obeso_sarcopenico: document.getElementById("tipo_obeso_sarcopenico").value,
                total_tipo_obeso: document.getElementById("tipo_obeso").value,
                total_tipo_atletico: document.getElementById("tipo_atletico").value,
                total_tipo_equilibrado: document.getElementById("tipo_equilibrado").value,
                total_tipo_otro: document.getElementById("tipo_otro").value,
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
                    ["Número de estudiantes atendidos por primera vez en el mes.", valoresCamposNutricion.total_primera_vez],
                    ["Número de expedientes realizados de estudiantes de primera vez en el mes.", valoresCamposNutricion.total_expedientes],
                    ["Número de estudiantes atendidos de manera subsecuente.", valoresCamposNutricion.total_subs_estudiantes],
                    ["Total de estudiantes atendidos.", valoresCamposNutricion.total_total_est],
                    ["Número de estudiantes con éxito (cumplimiento de recomendaciones y mejoría de salud así como de objetivos)", valoresCamposNutricion.total_nutricion_estudiantes_exito],
                    ["Total de sesiones realizadas en el mes", valoresCamposNutricion.total_total_sesiones],
                ],
                startY: startY,
                theme: "grid",
                bodyStyles: { lineColor: 0, lineWidth: 0.1 },
            });

            // Pruebas InBody
            doc.text("Pruebas InBody realizadas a los estudiantes:", pageWidth / 2, doc.lastAutoTable.finalY + 10, { align: "center" });

            const resumenInbody = [
                [{ content: "Pruebas totales realizadas", colSpan: 2 }, { content: valoresCamposNutricion.inbody_pruebas_totales }],
            ];

            const rowsInbody = [
                [{ content: "Tipo de resultado:", rowSpan: 5 },
                    { content: "Tipo Obeso Sarcopénico" },
                    { content: valoresCamposNutricion.total_tipo_obeso_sarcopenico }],
                [{ content: "Tipo Obeso" }, { content: valoresCamposNutricion.total_tipo_obeso }],
                [{ content: "Tipo Atlético" }, { content: valoresCamposNutricion.total_tipo_atletico }],
                [{ content: "Tipo Equilibrado" }, { content: valoresCamposNutricion.total_tipo_equilibrado }],
                [{ content: "Tipo Otro" }, { content: valoresCamposNutricion.total_tipo_otro }],
            ];

            const tablaInbody = [...resumenInbody, ...rowsInbody];

            doc.autoTable({
                body: tablaInbody,
                startY: doc.lastAutoTable.finalY + 12,
                theme: "grid",
                bodyStyles: { lineColor: 0, lineWidth: 0.1 },
            });

            // Atención grupal
            doc.text("Atención Grupal (Virtual o presencial)", pageWidth / 2, doc.lastAutoTable.finalY + 10, { align: "center" });

            doc.autoTable({
                body: [
                    ["Número de estudiantes registrados a sesiones grupales:", valoresCamposNutricion.total_reg_grupal],
                    ["Número de estudiantes asistentes a sesiones grupales:", valoresCamposNutricion.total_asist_grupal],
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
            doc.save(`Informe_Nutricion_${fecha}.pdf`);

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
