document.addEventListener("DOMContentLoaded", () => {
    inicializarNutricion();
});



function inicializarNutricion() {
    const { jsPDF } = window.jspdf; // Si no lo ponemos no nos lo detecta en el dom de la página de admin

    console.log('Inicializando el js de nutri');
    const editors = {};

    class FormEditor {
        constructor(containerSelector) {
            this.container = document.querySelector(containerSelector);
        }

        getEditableElements() {
            return this.container.querySelectorAll("input[name], select[name], textarea[name]");
        }

        loadData(data) {
            if (!data) return;
            for (const el of this.getEditableElements()) {
                const value = data[el.name];
                if (value === undefined) continue;

                if (el.type === 'checkbox') {
                    el.checked = ["1", "true", "sí"].includes(String(value).toLowerCase());
                } else {
                    el.value = value;
                }
            }
        }

        setupForExistingRecord() {
            this.container.dataset.existe = "true";
        }
    }

    const secciones = {
        nutricion: '.container',
        afis_nutricion: '.container',
        medica: '.container',
        afis_medica: '.container',
        fisica: '.container',
        afis_fisica: '.container',
        suma_informes: '.container',
        afis_totales: '.container',
    };

    for (const [clave, selector] of Object.entries(secciones)) {
        editors[clave] = new FormEditor(selector);
    }

    const btnBuscar = document.getElementById("btnBuscar");

    async function cargarInformeNutricion(fechain, fechafin) {
        try {
            const response = await fetch(`./php/conteo_nutri.php?fechain=${fechain}&fechafin=${fechafin}`);
            const texto = await response.text();
            console.log("Texto crudo recibido:", texto);

            const data = JSON.parse(texto);


            // Lista de secciones donde NO quieres mostrar el alert
            const seccionesSinAlerta = ['afis_nutricion', 'afis_medica', 'afis_fisica', 'afis_totales'];

            // Función para manejar secciones sin datos
            function manejarSeccionSinDatos(clave, elementoHTML) {
                // Mostrar alerta solo si no está en la lista de exclusión
                if (!seccionesSinAlerta.includes(clave)) {
                    Swal.fire({
                        icon: 'info',
                        title: 'Sin resultados',
                        text: 'No se encontraron registros para las fechas seleccionadas.',
                        confirmButtonText: 'Ok',
                        showClass: { popup: 'animate_animated animate_fadeInDown' },
                        hideClass: { popup: 'animate_animated animate_fadeOutUp' }
                    });
                }

                // Limpiar inputs dentro de esa sección
                elementoHTML.querySelectorAll('input, textarea, select').forEach(el => {
                    if (el.tagName === 'SELECT') {
                        el.selectedIndex = 0;
                    } else if (el.type !== 'hidden') {
                        el.value = '';
                    }
                });
            }

            // Bucle principal
            for (const clave in secciones) {
                const seccion = data[clave];
                const elementoHTML = document.querySelector(`[data-seccion="${clave}"]`);

                if (!elementoHTML) {
                    console.log(`Sección ${clave} no está activa en la pantalla. Se omite.`);
                    continue;
                }

                if (!seccion || !seccion.existe) {
                    manejarSeccionSinDatos(clave, elementoHTML);
                    continue; // Saltar el resto del código para esta sección
                }

                console.log(`Procesando sección: ${clave}`, seccion.datos);
                editors[clave].loadData(seccion.datos);
                editors[clave].setupForExistingRecord();
            }


        } catch (error) {
            console.error("Error al parsear JSON:", error);
            alert("Respuesta inválida del servidor.");
        }
    }

    btnBuscar.addEventListener("click", async (event) => {
        event.preventDefault();
        const fechain = document.getElementById("fechainicio").value;
        const fechafin = document.getElementById("fechafin").value;

        if (!fechain || !fechafin) {
            Swal.fire({
                icon: 'warning',
                title: 'Faltan fechas',
                text: 'Por favor, selecciona ambas fechas antes de generar el reporte.',
                confirmButtonText: 'Ok',
                showClass: {
                    popup: 'animate__animated animate__fadeInDown'
                },
                hideClass: {
                    popup: 'animate__animated animate__fadeOutUp'
                }
            });
            return;
        }
        if (fechain > fechafin) {
            Swal.fire({
                icon: 'error',
                title: 'Error de fechas',
                text: 'La fecha de inicio no puede ser posterior a la fecha de fin.',
                confirmButtonText: 'Ok',
                showClass: {
                    popup: 'animate__animated animate__fadeInDown'
                },
                hideClass: {
                    popup: 'animate__animated animate__fadeOutUp'
                }
            });
            return;
        }

        await cargarInformeNutricion(fechain, fechafin);
    });

    // Generar PDFS

    const botonSiguiente = document.getElementById("descargar");

    //Función para obtener los valores de los campos por sus IDs
    //Recibe un array de IDs y un valor por defecto
    function obtenerValoresCampos(ids = [], def = '') {
        const getValue = (id, d = def) => {
            const el = document.getElementById(id);
            return el?.value?.trim() || d;
        };

        const resultado = {};
        ids.forEach(id => {
            resultado[id] = getValue(id);
        });
        return resultado;
    }


    /* TOMAMOS TODOS LOS VALUES DE LOS CAMPOS. */

    //Campos de médica. 
    const camposMedica = [

        //Atención individual
        'total_medica_primera_vez',
        'total_medica_expedientes_pvez',
        'total_medica_subsecuentes',
        'total_medica_total_estudiantes',
        'total_medica_estudiantes_exito',
        'total_medica_referidos_cantidad',
        'total_medica_referidos_contrarreferencia',

        // Atención grupal
        'total_medica_registro_grupales',
        'total_medica_asistencia_grupales',

        //Covid + influenza
        'total_medica_estudiantes_atendidos',
        'total_medica_covid_confirmados',
        'total_medica_covid_sospechosos',
        'total_medica_influenza_confirmados',
        'total_medica_influenza_sospechosos',
        'total_medica_estudiantes_descartados',
        'total_medica_no_criterios',

        //Programa de entrega informada de preservativos
        'total_medica_ep_inscritos',
        'total_medica_ep_inscritos_pvez',
        'total_medica_ep_subsecuentes',

        //Recuento total de AFIS
        'medica_total_registrados',
        'medica_total_asistencia'
    ];

    /* CAMPOS FISICA */
    const camposFisica = [
        //Atención individual
        'total_fisica_primera_vez',
        'total_fisica_expedientes_pvez',
        'total_fisica_subsecuentes',
        'total_suma_pruebas_fisicas',
        'total_fisica_flexibilidad',
        'total_fisica_fuerza_muscular',
        'total_fisica_resistencia_fisica',
        'total_fisica_total_est',
        'total_fisica_estudiantes_exito',

        // Atención grupal
        'total_fisica_registro_sg',
        'total_fisica_asistencia_sg',

        //AFIS 
        'fisica_total_registrados',
        'fisica_total_asistencia'

    ];

    /* CAMPOS NUTRICION */
    const camposNutricion = [
        // Atención individual
        'total_primera_vez',
        'total_expedientes',
        'total_subs_estudiantes',
        'total_total_est',
        'total_nutricion_estudiantes_exito',
        'total_total_sesiones', // Nuevo campo para total de sesiones

        //Inbody
        'total_inbody_pruebas_totales',
        'total_tipo_obeso_sarcopenico',
        'total_tipo_obeso',
        'total_tipo_atletico',
        'total_tipo_equilibrado',
        'total_tipo_otro',

        // Atención grupal
        'total_reg_grupal',
        'total_asist_grupal',

        // AFIS
        'total_registrados',
        'total_asistencia'
    ];

    const camposTotales = [
        'suma_total_primera_vez',
        'suma_total_expedientes_primera_vez',
        'suma_total_estudiantes_subsecuentes',
        'suma_total_estudiantes_informes',
        'suma_total_estudiantes_exito',

        //Atencion grupal
        'suma_total_registros_grupales',
        'suma_total_asistencias_grupales',

        //AFIS 
        'suma_total_registros_afis',
        'suma_total_asistencias_afis'
    ];

    //Imagenes 

    // Función para reducir tamaño de imagen antes de convertirla
    function convertirImagenReducida(imgElement, maxWidth = 500) {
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



    //Btn para generar PDF de médica
    const btnGenerarPDFMedica = document.getElementById("btnGenerarPDFMedica");

    if (btnGenerarPDFMedica) {
        btnGenerarPDFMedica.addEventListener("click", (event) => {
            event.preventDefault();

            Swal.fire({
                title: '¿Deseas descargar el reporte?',
                icon: 'question',
                showCancelButton: true,
                confirmButtonText: 'Sí, descargar',
                cancelButtonText: 'Cancelar',
                showClass: {
                    popup: 'animate__animated animate__fadeIn'
                },
                hideClass: {
                    popup: 'animate__animated animate__fadeOut'
                }
            }).then((result) => {
                if (result.isConfirmed) {
                    // Aquí llamas a la función de generación de PDF
                    generarPDFMedica(); // <- sustituye por la función real: generarPDFMedica(), generarPDFNutricion(), etc.
                }
            });


        });
    } else {
        console.error("El botón btnGenerarPDFMedica no se encontró en el DOM.");
    }

    // Función para generar el PDF de médica
    function generarPDFMedica() {

        const fechain = document.getElementById("fechainicio").value;
        const fechafin = document.getElementById("fechafin").value;


        if (!fechain || !fechafin) {
            Swal.fire({
                icon: 'warning',
                title: 'Faltan fechas',
                text: 'Por favor, selecciona ambas fechas antes de generar el reporte.',
                confirmButtonText: 'Ok',
                showClass: {
                    popup: 'animate__animated animate__fadeInDown'
                },
                hideClass: {
                    popup: 'animate__animated animate__fadeOutUp'
                }
            });
            return;
        }

        console.log("Fechas seleccionadas:", fechain, fechafin);

        const { jsPDF } = window.jspdf; // 👈 importante si usas la versión UMD
        const doc = new jsPDF();

        //Imagenes
        const pageWidth = doc.internal.pageSize.getWidth(); // usualmente 210 para A4
        const imageWidth = 50;
        const imageHeight = 20;

        // Imagen izquierda (margen izquierdo)
        const xLeft = 10;

        // Imagen centrada
        const xCenter = (pageWidth - imageWidth) / 2;

        // Imagen derecha (margen derecho)
        const xRight = pageWidth - imageWidth - 10;

        // Todas a la misma altura (por ejemplo y=10)
        const y = 5;

        doc.addImage(logoPassword, 'PNG', xCenter, y, imageWidth, imageHeight);
        doc.addImage(logoFacultad, 'PNG', xLeft, y, imageWidth, imageHeight);
        doc.addImage(logoPreventiva, 'PNG', xRight + 25, y, imageWidth - 25, imageHeight);

        //Array de IDs de campos de médica
        const valoresCamposMedica = obtenerValoresCampos(camposMedica);
        console.log("Campos de médica:", valoresCamposMedica);

        // Título
        doc.setFontSize(16);
        doc.text("Informe Área Médica por periodo", 105, 35, { align: "center" });

        // Textos 
        doc.setFontSize(12);

        doc.text(`Desde: ${fechain}                                      Hasta: ${fechafin}`, 105, 47, { align: "center" });

        doc.text("Atención individual", 105, 55, { align: "center" });


        const tablaAtencionIndividual = [
            ["Número de estudiantes atendidos por primera vez en el mes.", valoresCamposMedica.total_medica_primera_vez],
            ["Número de expedientes realizados de estudiantes de primera vez en el mes.", valoresCamposMedica.total_medica_expedientes_pvez],
            ["Número de estudiantes atendidos de manera subsecuente.", valoresCamposMedica.total_medica_subsecuentes],
            ["Total de estudiantes atendidos.", valoresCamposMedica.total_medica_total_estudiantes],
            ["Número de estudiantes con éxito (cumplimiento de recomendaciones y mejoria de salud asi como de objetivos)", valoresCamposMedica.total_medica_estudiantes_exito],
            ["Número de estudiantes referidos a otros servicios de salud.", valoresCamposMedica.total_medica_referidos_cantidad],
            ["Número de estudiantes referidos que regresaron a la contrarreferencia.", valoresCamposMedica.total_medica_referidos_contrarreferencia]
        ];

        const tablaAtencionGrupal = [
            ["Número de estudiantes registrados a sesiones grupales:", valoresCamposMedica.total_medica_registro_grupales],
            ["Número de estudiantes asistentes a sesiones grupales:", valoresCamposMedica.total_medica_asistencia_grupales]
        ];

        // Tabla Covid + Influenza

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
            body: tablaAtencionIndividual,
            startY: 57,
            theme: 'grid',
            bodyStyles: {
                lineColor: 0,
                lineWidth: 0.1,
            }
        });

        doc.text("Atención grupal", 105, doc.previousAutoTable.finalY + 5, { align: "center" });

        doc.autoTable({
            body: tablaAtencionGrupal,
            startY: doc.previousAutoTable.finalY + 7,
            theme: 'grid',
            bodyStyles: {
                lineColor: 0,
                lineWidth: 0.1,
            }
        });

        doc.text("COVID + INFLUENZA", 105, doc.previousAutoTable.finalY + 5, { align: "center" });

        doc.autoTable({
            body: tablaCovidInfluenza,
            startY: doc.previousAutoTable.finalY + 7,
            theme: 'grid',
            bodyStyles: {
                lineColor: 0,
                lineWidth: 0.1,
            }
        });

        doc.text("Programa de entrega informada de preservativos", 105, doc.previousAutoTable.finalY + 5, { align: "center" });

        const tablaPreservativos = [
            ["Número de estudiantes inscritos al programa:", valoresCamposMedica.total_medica_ep_inscritos],
            ["Número de estudiantes inscritos por primera vez en el mes:", valoresCamposMedica.total_medica_ep_inscritos_pvez],
            ["Número de estudiantes subsecuentes:", valoresCamposMedica.total_medica_ep_subsecuentes]
        ];

        doc.autoTable({
            body: tablaPreservativos,
            startY: doc.previousAutoTable.finalY + 7,
            theme: 'grid',
            bodyStyles: {
                lineColor: 0,
                lineWidth: 0.1,
            }
        });

        doc.text("Recuento total de AFIS", 105, doc.previousAutoTable.finalY + 5, { align: "center" });
        const tablaAfis = [
            ["Número total de estudiantes registrados en AFIS:", valoresCamposMedica.medica_total_registrados],
            ["Número total de estudiantes que asistieron a AFIS:", valoresCamposMedica.medica_total_asistencia]
        ];

        doc.autoTable({
            body: tablaAfis,
            startY: doc.previousAutoTable.finalY + 7,
            theme: 'grid',
            bodyStyles: {
                lineColor: 0,
                lineWidth: 0.1,
            }
        });

        doc.save("informe_medica.pdf");
    }

    //Generar PDF de nutrición
    const btnGenerarPDFNutricion = document.getElementById("btnGenerarPDFNutricion");
    if (btnGenerarPDFNutricion) {
        btnGenerarPDFNutricion.addEventListener("click", (event) => {
            event.preventDefault();

            Swal.fire({
                title: '¿Deseas descargar el reporte?',
                icon: 'question',
                showCancelButton: true,
                confirmButtonText: 'Sí, descargar',
                cancelButtonText: 'Cancelar',
                showClass: {
                    popup: 'animate__animated animate__fadeIn'
                },
                hideClass: {
                    popup: 'animate__animated animate__fadeOut'
                }
            }).then((result) => {
                if (result.isConfirmed) {
                    // Aquí llamas a la función de generación de PDF
                    generarPDFNutricion(); // <- sustituye por la función real: generarPDFMedica(), generarPDFNutricion(), etc.
                }
            });


        });
    } else {
        console.error("El botón btnGenerarPDFMedica no se encontró en el DOM.");
    }

    // Función para generar el PDF de nutrición
    function generarPDFNutricion() {
        const { jsPDF } = window.jspdf; // Si no lo ponemos no nos lo detecta en el dom de la página de admin
        const doc = new jsPDF();
        const fechain = document.getElementById("fechainicio").value;
        const fechafin = document.getElementById("fechafin").value;


        if (!fechain || !fechafin) {
            Swal.fire({
                icon: 'warning',
                title: 'Faltan fechas',
                text: 'Por favor, selecciona ambas fechas antes de generar el reporte.',
                confirmButtonText: 'Ok',
                showClass: {
                    popup: 'animate__animated animate__fadeInDown'
                },
                hideClass: {
                    popup: 'animate__animated animate__fadeOutUp'
                }
            });
            return;
        }

        console.log("Fechas seleccionadas:", fechain, fechafin);
        //Imagenes
        const pageWidth = doc.internal.pageSize.getWidth(); // usualmente 210 para A4
        const imageWidth = 50;
        const imageHeight = 20;
        const xLeft = 10;
        const xCenter = (pageWidth - imageWidth) / 2;
        const xRight = pageWidth - imageWidth - 10; // Imagen derecha (margen derecho)
        const y = 5; // Todas a la misma altura (por ejemplo y=10)
        doc.addImage(logoPassword, 'PNG', xCenter, y, imageWidth, imageHeight);
        doc.addImage(logoFacultad, 'PNG', xLeft, y, imageWidth, imageHeight);
        doc.addImage(logoPreventiva, 'PNG', xRight + 25, y, imageWidth - 25, imageHeight);

        //Array de IDs de campos de nutrición
        const valoresCamposNutricion = obtenerValoresCampos(camposNutricion);
        console.log("Campos de nutrición:", valoresCamposNutricion);
        // Título
        doc.setFontSize(16);
        doc.text("Informe Área Nutrición por periodo", 105, 35, { align: "center" });
        // Textos
        doc.setFontSize(12);
        doc.text(`Desde: ${fechain}                                      Hasta: ${fechafin}`, 105, 47, { align: "center" });
        doc.text("Atención individual", 105, 55, { align: "center" });
        // Tablas de nutrición
        const tablaAtencionIndividual = [
            ["Número de estudiantes atendidos por primera vez en el mes.", valoresCamposNutricion.total_primera_vez],
            ["Número de expedientes realizados de estudiantes de primera vez en el mes.", valoresCamposNutricion.total_expedientes],
            ["Número de estudiantes atendidos de manera subsecuente.", valoresCamposNutricion.total_subs_estudiantes],
            ["Total de estudiantes atendidos.", valoresCamposNutricion.total_total_est],
            ["Número de estudiantes con éxito (cumplimiento de recomendaciones y mejoría de salud así como de objetivos)", valoresCamposNutricion.total_nutricion_estudiantes_exito],
            ["Número total de sesiones realizadas en el mes:", valoresCamposNutricion.total_total_sesiones]
        ];
        const tablaAtencionGrupal = [
            ["Número de estudiantes registrados a sesiones grupales:", valoresCamposNutricion.total_reg_grupal],
            ["Número de estudiantes asistentes a sesiones grupales:", valoresCamposNutricion.total_asist_grupal]
        ];

        doc.autoTable({
            body: tablaAtencionIndividual,
            startY: 57,
            theme: 'grid',
            bodyStyles: {
                lineColor: 0,
                lineWidth: 0.1,
            }
        });

        // Tabla InBody

        // Título centrado
        doc.text("Pruebas InBody realizadas a los estudiantes:", 105, doc.lastAutoTable.finalY + 10, { align: "center" });

        // Construcción de la tabla tipo COVID/INFLUENZA pero con datos de InBody
        const resumenInbody = [
            [{ content: "Pruebas totales realizadas", colSpan: 2 }, { content: valoresCamposNutricion.total_inbody_pruebas_totales}],
        ];

        const rowsInbody = [
            [
                { content: "Tipo de resultado:", rowSpan: 5 },

                { content: "Tipo Obeso Sarcopénico" },
                { content: valoresCamposNutricion.total_tipo_obeso_sarcopenico }
            ],
            [
                { content: "Tipo Obeso" },
                { content: valoresCamposNutricion.total_tipo_obeso }
            ],
            [
                { content: "Tipo Atlético" },
                { content: valoresCamposNutricion.total_tipo_atletico }
            ],
            [
                { content: "Tipo Equilibrado" },
                { content: valoresCamposNutricion.total_tipo_equilibrado }
            ],
            [
                { content: "Tipo Otro" },
                { content: valoresCamposNutricion.total_tipo_otro }
            ]
        ];

        const tablaInbody = [...resumenInbody, ...rowsInbody];

        doc.autoTable({
            body: tablaInbody,
            startY: doc.lastAutoTable ? doc.lastAutoTable.finalY + 12 : 20,
            theme: 'grid',
            bodyStyles: {
                lineColor: 0,
                lineWidth: 0.1
            }
        });

        doc.text("Atención grupal", 105, doc.previousAutoTable.finalY + 5, { align: "center" });
        doc.autoTable({
            body: tablaAtencionGrupal,
            startY: doc.previousAutoTable.finalY + 7, // Continuar después de la tabla anterior
            theme: 'grid',
            bodyStyles: {
                lineColor: 0,
                lineWidth: 0.1,
            }
        });
        doc.text("Recuento total de AFIS", 105, doc.previousAutoTable.finalY + 5, { align: "center" });
        const tablaAfis = [
            ["Número total de estudiantes registrados en AFIS:", valoresCamposNutricion.total_registrados],
            ["Número total de estudiantes que asistieron a AFIS:", valoresCamposNutricion.total_asistencia]
        ];
        doc.autoTable({
            body: tablaAfis,
            startY: doc.previousAutoTable.finalY + 7,
            theme: 'grid',
            bodyStyles: {
                lineColor: 0,
                lineWidth: 0.1,
            }
        });
        doc.save("informe_nutricion.pdf");
    }

    //Generar PDF de física


    const btnGenerarPDFFisica = document.getElementById("btnGenerarPDFFisica");
    if (btnGenerarPDFFisica) {
        btnGenerarPDFFisica.addEventListener("click", (event) => {
            event.preventDefault();
            Swal.fire({
                title: '¿Deseas descargar el reporte?',
                icon: 'question',
                showCancelButton: true,
                confirmButtonText: 'Sí, descargar',
                cancelButtonText: 'Cancelar',
                showClass: {
                    popup: 'animate__animated animate__fadeIn'
                },
                hideClass: {
                    popup: 'animate__animated animate__fadeOut'
                }
            }).then((result) => {
                if (result.isConfirmed) {
                    // Aquí llamas a la función de generación de PDF
                    generarPDFFisica(); // <- sustituye por la función real: generarPDFMedica(), generarPDFNutricion(), etc.
                }
            });


        });
    } else {
        console.error("El botón btnGenerarPDFMedica no se encontró en el DOM.");
    }

    // Función para generar el PDF de física
    function generarPDFFisica() {

        const doc = new jsPDF();
        const fechain = document.getElementById("fechainicio").value;
        const fechafin = document.getElementById("fechafin").value;


        if (!fechain || !fechafin) {
            Swal.fire({
                icon: 'warning',
                title: 'Faltan fechas',
                text: 'Por favor, selecciona ambas fechas antes de generar el reporte.',
                confirmButtonText: 'Ok',
                showClass: {
                    popup: 'animate__animated animate__fadeInDown'
                },
                hideClass: {
                    popup: 'animate__animated animate__fadeOutUp'
                }
            });
            return;
        }
        console.log("Fechas seleccionadas:", fechain, fechafin);
        //Imagenes
        const pageWidth = doc.internal.pageSize.getWidth(); // usualmente 210 para A4
        const imageWidth = 50;
        const imageHeight = 20;
        const xLeft = 10;
        const xCenter = (pageWidth - imageWidth) / 2;
        const xRight = pageWidth - imageWidth - 10; // Imagen derecha (margen derecho)
        const y = 5; // Todas a la misma altura (por ejemplo y=10)
        doc.addImage(logoPassword, 'PNG', xCenter, y, imageWidth, imageHeight);
        doc.addImage(logoFacultad, 'PNG', xLeft, y, imageWidth, imageHeight);
        doc.addImage(logoPreventiva, 'PNG', xRight + 25, y, imageWidth - 25, imageHeight);


        //Array de IDs de campos de física
        const valoresCamposFisica = obtenerValoresCampos(camposFisica);


        console.log("Campos de física:", valoresCamposFisica);
        // Título
        doc.setFontSize(16);
        doc.text("Informe Área Física por periodo", 105, 35, { align: "center" });
        // Textos
        doc.setFontSize(12);
        doc.text(`Desde: ${fechain}                                      Hasta: ${fechafin}`, 105, 47, { align: "center" });
        doc.text("Atención individual", 105, 55, { align: "center" });
// Tablas de física
const tablaAtencionIndividual = [
    ["Número de estudiantes atendidos por primera vez en el mes.", valoresCamposFisica.total_fisica_primera_vez],
    ["Número de expedientes realizados de estudiantes de primera vez en el mes.", valoresCamposFisica.total_fisica_expedientes_pvez],
    ["Número de estudiantes atendidos de manera subsecuente.", valoresCamposFisica.total_fisica_subsecuentes],
    ["Total de estudiantes atendidos.", valoresCamposFisica.total_fisica_total_est],
    ["Número de estudiantes con éxito (cumplimiento de recomendaciones y mejoría de salud así como de objetivos)", valoresCamposFisica.total_fisica_estudiantes_exito],
];

const tablaAtencionGrupal = [
    ["Número de estudiantes registrados a sesiones grupales:", valoresCamposFisica.total_fisica_registro_sg],
    ["Número de estudiantes asistentes a sesiones grupales:", valoresCamposFisica.total_fisica_asistencia_sg]
];

const tablaPruebasFisicas = [
    ["Número de estudiantes que realizaron Pruebas Fisicas este mes.", valoresCamposFisica.total_suma_pruebas_fisicas],
    ["Número de estudiantes que realizaron la prueba de flexibilidad.", valoresCamposFisica.total_fisica_flexibilidad],
    ["Número de estudiantes que realizaron la prueba de fuerza muscular.", valoresCamposFisica.total_fisica_fuerza_muscular],
    ["Número de estudiantes que realizaron la prueba de resistencia física.", valoresCamposFisica.total_fisica_resistencia_fisica]
];

// --- Atencion individual ---
doc.autoTable({
    body: tablaAtencionIndividual,
    startY: 57,
    theme: 'grid',
    bodyStyles: {
        lineColor: 0,
        lineWidth: 0.1,
    }
});
doc.text("Atención individual", 105, 55, { align: "center" });

// --- Pruebas físicas ---
doc.text("Pruebas físicas", 105, doc.previousAutoTable.finalY + 5, { align: "center" });
doc.autoTable({
    body: tablaPruebasFisicas,
    startY: doc.previousAutoTable.finalY + 7,
    theme: 'grid',
    bodyStyles: {
        lineColor: 0,
        lineWidth: 0.1,
    }
});

// --- Atención grupal ---
doc.text("Atención grupal", 105, doc.previousAutoTable.finalY + 5, { align: "center" });
doc.autoTable({
    body: tablaAtencionGrupal,
    startY: doc.previousAutoTable.finalY + 7, // Continuar después de la tabla anterior
    theme: 'grid',
    bodyStyles: {
        lineColor: 0,
        lineWidth: 0.1,
    }
});

// --- AFIS ---
doc.text("Recuento total de AFIS", 105, doc.previousAutoTable.finalY + 5, { align: "center" });
const tablaAfis = [
    ["Número total de estudiantes registrados en AFIS:", valoresCamposFisica.fisica_total_registrados],
    ["Número total de estudiantes que asistieron a AFIS:", valoresCamposFisica.fisica_total_asistencia]
];
doc.autoTable({
    body: tablaAfis,
    startY: doc.previousAutoTable.finalY + 7,
    theme: 'grid',
    bodyStyles: {
        lineColor: 0,
        lineWidth: 0.1,
    }
});

doc.save("informe_fisica.pdf");
    }

    // Generar PDF TOTALES
    const btnGenerarPDFTotales = document.getElementById("btnGenerarPDFTotales");
    if (btnGenerarPDFTotales) {
        btnGenerarPDFTotales.addEventListener("click", (event) => {
            event.preventDefault();
            Swal.fire({
                title: '¿Deseas descargar el reporte?',
                icon: 'question',
                showCancelButton: true,
                confirmButtonText: 'Sí, descargar',
                cancelButtonText: 'Cancelar',
                showClass: {
                    popup: 'animate__animated animate__fadeIn'
                },
                hideClass: {
                    popup: 'animate__animated animate__fadeOut'
                }
            }).then((result) => {
                if (result.isConfirmed) {
                    // Aquí llamas a la función de generación de PDF
                    generarPDFTotales(); // <- sustituye por la función real si es diferente
                }
            });
        });
    }



    function generarPDFTotales() {
        const doc = new jsPDF();
        const fechain = document.getElementById("fechainicio").value;
        const fechafin = document.getElementById("fechafin").value;
        if (!fechain || !fechafin) {
            alert("Por favor, selecciona ambas fechas.");
            return;
        }
        console.log("Fechas seleccionadas:", fechain, fechafin);
        //Imagenes
        const pageWidth = doc.internal.pageSize.getWidth(); // usualmente 210 para A4
        const imageWidth = 50;
        const imageHeight = 20;
        const xLeft = 10;
        const xCenter = (pageWidth - imageWidth) / 2;
        const xRight = pageWidth - imageWidth - 10; // Imagen derecha (margen derecho)
        const y = 5; // Todas a la misma altura (por ejemplo y=10)
        doc.addImage(logoPassword, 'PNG', xCenter, y, imageWidth, imageHeight);
        doc.addImage(logoFacultad, 'PNG', xLeft, y, imageWidth, imageHeight);
        doc.addImage(logoPreventiva, 'PNG', xRight + 25, y, imageWidth - 25, imageHeight);
        //Array de IDs de campos totales
        const valoresCamposTotales = obtenerValoresCampos(camposTotales);
        console.log("Campos totales:", valoresCamposTotales);
        // Título
        doc.setFontSize(16);
        doc.text("Informe Totales por periodo", 105, 35, { align: "center" });
        // Textos
        doc.setFontSize(12);
        doc.text(`Desde: ${fechain}                                      Hasta: ${fechafin}`, 105, 47, { align: "center" });
        doc.text("Totales de informes", 105, 55, { align: "center" });
        // Tablas de totales
        const tablaTotalesAsistenciaIndividual = [
            ["Número total de estudiantes atendidos por primera vez en el mes:", valoresCamposTotales.suma_total_primera_vez],
            ["Número total de expedientes realizados de estudiantes de primera vez en el mes:", valoresCamposTotales.suma_total_expedientes_primera_vez],
            ["Número total de estudiantes atendidos de manera subsecuente:", valoresCamposTotales.suma_total_estudiantes_subsecuentes],
            ["Total de estudiantes atendidos en informes:", valoresCamposTotales.suma_total_estudiantes_informes],
            ["Número total de estudiantes con éxito (cumplimiento de recomendaciones y mejoría de salud así como de objetivos)", valoresCamposTotales.suma_total_estudiantes_exito]
        ];

        //Atención grupal

        const tablaAsistenciaGrupal = [
            ["Número total de estudiantes registrados a sesiones grupales:", valoresCamposTotales.suma_total_registros_grupales],
            ["Número total de estudiantes que asistieron a sesiones grupales:", valoresCamposTotales.suma_total_asistencias_grupales]
        ];

        //AFIS 

        const tablaAfis = [
            ["Número total de estudiantes registrados en AFIS:", valoresCamposTotales.suma_total_registros_afis],
            ["Número total de estudiantes que asistieron a AFIS:", valoresCamposTotales.suma_total_asistencias_afis]
        ];

        doc.autoTable({
            body: tablaTotalesAsistenciaIndividual,
            startY: 57,
            theme: 'grid',
            bodyStyles: {
                lineColor: 0,
                lineWidth: 0.1,
            }
        });

        doc.text("Suma Atención grupal", 105, doc.previousAutoTable.finalY + 5, { align: "center" });
        doc.autoTable({
            body: tablaAsistenciaGrupal,
            startY: doc.previousAutoTable.finalY + 7, // Continuar después de la tabla anterior
            theme: 'grid',
            bodyStyles: {
                lineColor: 0,
                lineWidth: 0.1,
            }
        });

        doc.text("Suma Recuento total de AFIS", 105, doc.previousAutoTable.finalY + 5, { align: "center" });
        doc.autoTable({
            body: tablaAfis,
            startY: doc.previousAutoTable.finalY + 7,
            theme: 'grid',
            bodyStyles: {
                lineColor: 0,
                lineWidth: 0.1,
            }
        });



        doc.save("informe_totales.pdf");

    } //Fin de generarPDFTotales

}//Fin de inicializarNutricion

