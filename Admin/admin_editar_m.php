<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Consulta de Area Atención Médico-Preventiva</title>
<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
<!-- Importamos jspdf -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.28/jspdf.plugin.autotable.min.js"></script>
<link rel="stylesheet" type="text/css" href="../Admin/admin-css/buttons.css">
<link rel="stylesheet" type="text/css" href="../Admin/admin-css/admin_editar_m.css">
</head>
<body>
<div class="header-images">
       <div class="logo-left">
           <img src="../src/images/logoFacmed.png" alt="FACULTAD MEDICINA" id="miLogoFacultad">
       </div>
        
       <div class="logo-center">
          <img src="../src/images/password.jpeg" alt="PASSWORD" id="miLogo">
      </div>
      
      <div class="logo-right">
          <img src="../src/images/logoPreventiva.png" alt="PREVENTIVA" id="miLogoPreventiva">
       </div>
</div>
<form id="form-med" >
<div class="home-button-container">
    <a href="./menu.html" class="home-button">Menú Principal</a>
</div>

<div class="container">
<h1>Informe Mensual</h1>
   <h2>Consultar informe</h2>
<div class="header-container">
  <div class="contenido-central">
    <h3>Área: Atención Médico-Preventiva</h3>
    <h3><span id="fechaActual"></span></h3>

  </div>

</div>
<div class="elec-fechas">
    <div class="form-group">
      <label>Seleccionar mes a consultar:</label>
      <input type="month" id="fechaMes" name="fechain" required>
    </div>

  <div class="fecha-col">
    <button type="button" id="btnBuscar">Buscar</button>
  </div>
</div>

      <h2>Atención Individual (Virtual o presencial)</h2>
      <table>
        <tr>
          <td>
            <label for="medica_primera_vez">Número de estudiantes atendidos por primera vez en el mes. </label>

          </td>
          <td>
            <input type="number" name="medica_primera_vez" id="medica_primera_vez">
          </td>
        </tr>
        <tr>
          <td>
            <label for="medica_expedientes_pvez">Número de expedientes realizados de estudiantes de primera vez en el
              mes.</label>
          </td>
          <td>
            <input type="number" name="medica_expedientes_pvez" id="medica_expedientes_pvez"> </td>
        </tr>
        <tr>
          <td>
            <label for="medica_subsecuentes">Número de estudiantes atendidos de manera subsecuente. </label>

          </td>
          <td>
            <input type="number" name="medica_subsecuentes" id="medica_subsecuentes">
          </td>
        </tr>
        <tr>
          <td>
            <label for="medica_total_estudiantes">Total de estudiantes atendidos.</label>
          </td>
          <td>
            <input type="number" name="medica_total_estudiantes" id="medica_total_estudiantes">
          </td>
        </tr>
        <tr>
          <td>
            <label for="medica_estudiantes_exito">Número de estudiantes con éxito (cumplimiento de recomendaciones y
              mejoria de salud asi como de objetivos)</label>
          </td>
          <td>
            <input type="number" name="medica_estudiantes_exito" id="medica_estudiantes_exito">
          </td>
        </tr>
        <!-- Número de estudiantes y servicios a los que fueron referidos-->
        <tr>
          <td>
            <label for="medica_referidos_area">Número de estudiantes y servicios a los que fueron referidos</label>
          </td>
          <td>
            <input type="number" id="medica_referidos_cantidad" name="medica_referidos_cantidad" placeholder="cantidad">
            <input type="text" name="medica_referidos_area" id="medica_referidos_area"
              placeholder="Ej: 75 Neuro, 1 M. Fam, 1 M. Prev." maxlength="50">
          </td>

        </tr>
        <tr>
          <td>
            <label for="medica_referidos_contrarreferencia">Número de estudiantes referidos con contrarreferencia de
              diagnóstico.</label>
          </td>
          <td>
            <input type="number" name="medica_referidos_contrarreferencia" id="medica_referidos_contrarreferencia">
          </td>
        </tr>

      </table>


      <!-- Atención grupal -->
      <h2>Atención Grupal(Virtual o presencial)</h2>
      <table>

        <tr>
          <td>
            <label for="medica_registro_grupales">Número de estudiantes registrados a sesiones grupales:</label>
          </td>
          <td>
            <input type="number" name="medica_registro_grupales" id="medica_registro_grupales">
          </td>
        </tr>
        <tr>
          <td>
            <label for="medica_asistencia_grupales">Número de estudiantes asistentes a sesiones grupales:</label>
          </td>
          <td>
            <input type="number" name="medica_asistencia_grupales" id="medica_asistencia_grupales">
          </td>
        </tr>

      </table>

      <h2>COVID + INFLUENZA</h2>
      <table>
        <tr>
          <td colspan="2">
            <label for="medica_estudiantes_atendidos">Número de estudiantes atendidos:</label>
          </td>
          <td>
            <input type="number" name="medica_estudiantes_atendidos" id="medica_estudiantes_atendidos">
          </td>
        </tr>

        <!-- COVID -->
        <tr>
          <td rowspan="2" style="text-align: left; font-weight: bold; padding-left: 10px;">COVID</td>
          <td style="padding-left: 30px;">
            <label for="medica_covid_confirmados">Número de casos confirmados:</label>
          </td>
          <td>
            <input type="number" name="medica_covid_confirmados" id="medica_covid_confirmados">
          </td>
        </tr>

        <tr>
          <td style="padding-left: 30px;">
            <label for="medica_covid_sospechosos">Número de casos sospechosos:</label>
          </td>
          <td>
            <input type="number" name="medica_covid_sospechosos" id="medica_covid_sospechosos">
          </td>
        </tr>

        <tr>
          <td rowspan="2" style="text-align: left; font-weight: bold; padding-left: 10px;">INFLUENZA</td>
          <td style="padding-left: 30px;">
            <label for="medica_influenza_confirmados">Número de casos confirmados:</label>
          </td>
          <td>
            <input type="number" name="medica_influenza_confirmados" id="medica_influenza_confirmados">
          </td>
        </tr>
        <tr>
          <td style="padding-left: 30px;">
            <label for="medica_influenza_sospechosos">Número de casos sospechosos:</label>
          </td>
          <td>
            <input type="number" name="medica_influenza_sospechosos" id="medica_influenza_sospechosos">
          </td>
        </tr>

        <tr>
          <td colspan="2">
            <label for="medica_estudiantes_descartados">Número de casos descartados:</label>
          </td>
          <td>
            <input type="number" name="medica_estudiantes_descartados" id="medica_estudiantes_descartados">
          </td>
        </tr>

        <tr>
          <td colspan="2">
            <label for="medica_no_criterios">Número de casos que no cumplieron criterios:</label>
          </td>
          <td>
            <input type="number" name="medica_no_criterios" id="medica_no_criterios">
          </td>
        </tr>
      </table>
      <h2>PROGRAMA ENTREGA INFORMADA DE PRESERVATIVOS</h2>
      <table>
        <tr>
          <td>
            <label for="medica_ep_inscritos">Número total de estudiantes inscritos en el programa:</label>

          </td>
          <td>
            <input type="number" name="medica_ep_inscritos" id="medica_ep_inscritos">
          </td>
        </tr>
        <tr>
          <td>
            <label for="medica_ep_inscritos_pvez">Número de estudiantes inscritos por primera vez: </label>

          </td>
          <td>
            <input type="number" name="medica_ep_inscritos_pvez" id="medica_ep_inscritos_pvez">
          </td>
        </tr>
        <tr>
          <td>
            <label for="medica_ep_subsecuentes">Número de estudiantes subsecuentes:</label>
          </td>
          <td>
            <input type="number" name="medica_ep_subsecuentes" id="medica_ep_subsecuentes">
          </td>
        </tr>

      </table>

      <h2>AFIS registradas</h2>
      <table>
        <tr>
          <td>
            <label for="afi_fecha">Fecha:</label>
          </td>
          <td>
            <input type="date" name="afi_fecha[]" id="afi_fecha0">
          </td>
          <td>
            <label for="afi_nombre">Nombre AFI:</label>
          </td>
          <td>
            <input type="text" name="afi_nombre[]" id="afi_nombre0">
          </td>
          <td>
            <label for="registrado">Cuantos se registraron</label>
          </td>
          <td>
            <input type="number" name="registrado[]" id="registrado0">
          </td>
          <td>
            <label for="afi_asist">Asistentes:</label>
          </td>
          <td>
            <input type="number" name="afi_asist[]" id="afi_asist0">
          </td>
        </tr>

        <!-- AFIS 2 -->
        <tr>
          <td>
            <label for="afi_fecha">Fecha:</label>
          </td>
          <td>
            <input type="date" name="afi_fecha[]" id="afi_fecha1">
          </td>
          <td>
            <label for="afi_nombre">Nombre AFI:</label>
          </td>
          <td>
            <input type="text" name="afi_nombre[]" id="afi_nombre1">
          </td>
          <td>
            <label for="registrado">Cuantos se registraron</label>
          </td>
          <td>
            <input type="number" name="registrado[]" id="registrado1">
          </td>
          <td>
            <label for="afi_asist">Asistentes:</label>
          </td>
          <td>
            <input type="number" name="afi_asist[]" id="afi_asist1">
          </td>
        </tr>

        <!-- AFIS 3 -->

        <tr>
          <td>
            <label for="afi_fecha">Fecha:</label>
          </td>
          <td>
            <input type="date" name="afi_fecha[]" id="afi_fecha2">
          </td>
          <td>
            <label for="afi_nombre">Nombre AFI:</label>
          </td>
          <td>
            <input type="text" name="afi_nombre[]" id="afi_nombre2">
          </td>
          <td>
            <label for="registrado">Cuantos se registraron</label>
          </td>
          <td>
            <input type="number" name="registrado[]" id="registrado2">
          </td>
          <td>
            <label for="afi_asist">Asistentes:</label>
          </td>
          <td>
            <input type="number" name="afi_asist[]" id="afi_asist2">
          </td>
        </tr>
</table>
</div>
<button id="btnModificar" type="submit">Modificar</button>
</form>
<script src="./js/update_m.js"></script>
</body>
</html>