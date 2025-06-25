<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Consulta de Área Nutriciona</title>
<link rel="stylesheet" type="text/css" href="../admin-css/admin-nutricion.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.29/jspdf.plugin.autotable.min.js"></script>

</head>
<body>


<h1>Informe Mensual</h1>
   <h2>Consultar informes anteriores</h2>
<div class="header-container">
  <div class="contenido-central">
    <h3>Área: Atención Médico-Preventiva</h3>
    <h3>Fecha: <span id="fechaActual"></span></h3>

  </div>
  
</div>

<div class="elec-fechas">
  <div class="fecha-col">
    <label for="fechainicio">Desde:</label>
    <input type="month" name="fechainicio" id="fechainicio" required>
  </div>

  <div class="fecha-col">
    <label for="fechafin">Hasta:</label>
    <input type="month" name="fechafin" id="fechafin" required>
  </div>

  <div class="fecha-col">
    <button id="btnBuscar">Buscar</button>
  </div>
</div>



      <h2>Atención Individual (Virtual o presencial)</h2>
      <table>
        <tr>
          <td>
            <label for="total_medica_primera_vez">Número de estudiantes atendidos por primera vez en el mes. </label>

          </td>
          <td>
            <input type="number" name="total_medica_primera_vez" id="total_medica_primera_vez">
          </td>
        </tr>
        <tr>
          <td>
            <label for="total_medica_expedientes_pvez">Número de expedientes realizados de estudiantes de primera vez en el
              mes.</label>
          </td>
          <td>
            <input type="number" name="total_medica_expedientes_pvez" id="total_medica_expedientes_pvez" </td>
        </tr>
        <tr>
          <td>
            <label for="total_medica_subsecuentes">Número de estudiantes atendidos de manera subsecuente. </label>

          </td>
          <td>
            <input type="number" name="total_medica_subsecuentes" id="total_medica_subsecuentes">
          </td>
        </tr>
        <tr>
          <td>
            <label for="total_medica_total_estudiantes">Total de estudiantes atendidos.</label>
          </td>
          <td>
            <input type="number" name="total_medica_total_estudiantes" id="total_medica_total_estudiantes">
          </td>
        </tr>
        <tr>
          <td>
            <label for="total_medica_estudiantes_exito">Número de estudiantes con éxito (cumplimiento de recomendaciones y
              mejoria de salud asi como de objetivos)</label>
          </td>
          <td>
            <input type="number" name="total_medica_estudiantes_exito" id="total_medica_estudiantes_exito">
          </td>
        </tr>
        <!-- Número de estudiantes y servicios a los que fueron referidos-->
        <tr>
          <td>
            <label for="medica_referidos_area">Número de estudiantes a los que fueron referidos</label>
          </td>
          <td>
            <input type="number" id="total_medica_referidos_cantidad" name="total_medica_referidos_cantidad" >

          </td>

        </tr>
        <tr>
          <td>
            <label for="total_medica_referidos_contrarreferencia">Número de estudiantes referidos con contrarreferencia de diagnóstico.</label>
          </td>
          <td>
            <input type="number" name="total_medica_referidos_contrarreferencia" id="total_medica_referidos_contrarreferencia">
          </td>
        </tr>

      </table>

  <h2>Atención Grupal(Virtual o presencial)</h2>
      <table>
       
        <tr>
          <td>
            <label for="total_medica_registro_grupales">Número de estudiantes registrados a sesiones grupales:</label>
          </td>
          <td>
            <input type="number" name="total_medica_registro_grupales" id="total_medica_registro_grupales">
          </td>
        </tr>
        <tr>
          <td>
            <label for="total_medica_asistencia_grupales">Número de estudiantes asistentes a sesiones grupales:</label>
          </td>
          <td>
            <input type="number" name="total_medica_asistencia_grupales" id="total_medica_asistencia_grupales">
          </td>
        </tr>
     
      </table>

      <h2>COVID + INFLUENZA</h2>
      <table>
        <tr>
          <td colspan="2">
            <label for="total_medica_estudiantes_atendidos">Número de estudiantes atendidos:</label>
          </td>
          <td>
            <input type="number" name="total_medica_estudiantes_atendidos" id="total_medica_estudiantes_atendidos">
          </td>
        </tr>

        <!-- COVID -->
        <tr>
          <td rowspan="2" style="text-align: left; font-weight: bold; padding-left: 10px;">COVID</td>
          <td style="padding-left: 30px;">
            <label for="total_medica_covid_confirmados">Número de casos confirmados:</label>
          </td>
          <td>
            <input type="number" name="total_medica_covid_confirmados" id="total_medica_covid_confirmados">
          </td>
        </tr>

        <tr>
          <td style="padding-left: 30px;">
            <label for="total_medica_covid_sospechosos">Número de casos sospechosos:</label>
          </td>
          <td>
            <input type="number" name="total_medica_covid_sospechosos" id="total_medica_covid_sospechosos">
          </td>
        </tr>

        <tr>
          <td rowspan="2" style="text-align: left; font-weight: bold; padding-left: 10px;">INFLUENZA</td>
         <td style="padding-left: 30px;">
            <label for="total_medica_influenza_confirmados">Número de casos confirmados:</label>
          </td>
          <td>
            <input type="number" name="total_medica_influenza_confirmados" id="total_medica_influenza_confirmados">
          </td>
        </tr>
        <tr>
          <td style="padding-left: 30px;">
            <label for="total_medica_influenza_sospechosos">Número de casos sospechosos:</label>
          </td>
          <td>
            <input type="number" name="total_medica_influenza_sospechosos" id="total_medica_influenza_sospechosos">
          </td>
        </tr>

        <tr>
          <td colspan="2">
            <label for="total_medica_estudiantes_descartados">Número de casos descartados:</label>
          </td>
          <td>
            <input type="number" name="total_medica_estudiantes_descartados" id="total_medica_estudiantes_descartados">
          </td>
        </tr>

        <tr>
          <td colspan="2">
            <label for="total_medica_no_criterios">Número de casos que no cumplieron criterios:</label>
          </td>
          <td>
            <input type="number" name="total_medica_no_criterios" id="total_medica_no_criterios">
          </td>
        </tr>
      </table>
      <h2>PROGRAMA ENTREGA INFORMADA DE PRESERVATIVOS</h2>
      <table>
        <tr>
          <td>
            <label for="total_medica_ep_inscritos">Número total de estudiantes inscritos en el programa:</label>

          </td>
          <td>
            <input type="number" name="total_medica_ep_inscritos" id="total_medica_ep_inscritos">
          </td>
        </tr>
        <tr>
          <td>
            <label for="total_medica_ep_inscritos_pvez">Número de estudiantes inscritos por primera vez: </label>

          </td>
          <td>
            <input type="number" name="total_medica_ep_inscritos_pvez" id="total_medica_ep_inscritos_pvez">
          </td>
        </tr>
        <tr>
          <td>
            <label for="total_medica_ep_subsecuentes">Número de estudiantes subsecuentes:</label>
          </td>
          <td>
            <input type="number" name="total_medica_ep_subsecuentes" id="total_medica_ep_subsecuentes">
          </td>
        </tr>

      </table>

<h2>Recuento total de estudiantes (AFIS)</h2>
<table>
  <tr>
      <td>
      <label for ="medica_total_registrados">Cuantos se registraron</label>
    </td>
    <td>
      <input type="number" name="medica_total_registrados" id="medica_total_registrados">
    </td>
    <td>
      <label for="medica_total_asistencia">Asistentes:</label>
    </td>
    <td>
      <input type="number" name="medica_total_asistencia" id="medica_total_asistencia">
</td>
</table>
</div>
<button id="btnGenerarPDFMedica">Descargar reporte</button>


<script src="../js/admin-nutricion.js"></script>

</body>
</html>
