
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
    <input type="month" name="inicio" id="fechainicio" required>
  </div>

  <div class="fecha-col">
    <label for="fechafin">Hasta:</label>
    <input type="month" name="fin" id="fechafin" required>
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
            <input type="number" name="medica_estudiantes_exito " id="medica_estudiantes_exito">
          </td>
        </tr>
        <!-- Número de estudiantes y servicios a los que fueron referidos-->
        <tr>
          <td>
            <label for="medica_referidos_area">Número de estudiantes a los que fueron referidos</label>
          </td>
          <td>
            <input type="number" id="medica_referidos_cantidad" name="medica_referidos_cantidad" >

          </td>

        </tr>
        <tr>
          <td>
            <label for=" medica_referidos_contrarreferencia">Número de estudiantes referidos con contrarreferencia de diagnóstico.</label>
          </td>
          <td>
            <input type="number" name=" medica_referidos_contrarreferencia" id=" medica_referidos_contrarreferencia">
          </td>
        </tr>

      </table>

  <h2>Atención Grupal(Virtual o presencial)</h2>
      <table>
       
        <tr>
          <td>
            <label for="medica_registro_estudiantes_grupales">Número de estudiantes registrados a sesiones grupales:</label>
          </td>
          <td>
            <input type="number" name="medica_registro_estudiantes_grupales" id="medica_registro_estudiantes_grupales">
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
            <label for="medica_ep_inscritos_pvez">Número de estudiantes subsecuentes:</label>
          </td>
          <td>
            <input type="number" name="medica_ep_inscritos_pvez" id="medica_ep_inscritos_pvez">
          </td>
        </tr>

      </table>

<h2>Recuento total de estudiantes (AFIS)</h2>
<table>
  <tr>
      <td>
      <label for ="registrado">Cuantos se registraron</label>
    </td>
    <td>
      <input type="number" name="total_registrados" id="registrado">
    </td>
    <td>
      <label for="afi_asist">Asistentes:</label>
    </td>
    <td>
      <input type="number" name="total_asistencia" id="afi_asist">
</td>
</table>
</div>
<button id="descargar">Descargar reporte</button>
