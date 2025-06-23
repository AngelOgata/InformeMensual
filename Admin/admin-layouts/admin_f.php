<h1>Informe Mensual</h1>
<h2>Consultar informes anteriores</h2>
<div class="header-container">
  <div class="contenido-central">
    <h3>Área: Salud Fisica</h3>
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
      <label for="total_fisica_primera_vez">Numero de estudiantes atendidos por primera vez en el mes. </label>
    </td>
    <td>
      <input type="number" name="total_fisica_primera_vez" id="total_fisica_primera_vez">
    </td>
  </tr>
  <tr>
    <td>
      <label for="total_fisica_expedientes_pvez">Número de expedientes realizados de estudiantes de primera vez en el mes. </label>
    </td>
    <td>
      <input type="number" name="total_fisica_expedientes_pvez" id="total_fisica_expedientes_pvez">
    </td>
  </tr>
  <tr>
    <td>
      <label for="total_fisica_subsecuentes">Número de estudiantes atendidos de manera subsecuente. </label>
    </td>
    <td>
      <input type="number" name="total_fisica_subsecuentes" id="total_fisica_subsecuentes">
    </td>
  </tr>
  <tr>
    <td>
      <label for="total_suma_pruebas_fisicas">Número de estudiantes que realizaron Pruebas Fisicas este mes. </label>
    </td>
    <td>
      <input type="number" name="total_suma_pruebas_fisicas" id="total_suma_pruebas_fisicas">
    </td>
  </tr>
  <tr>
    <td>
      <label for="total_fisica_flexibilidad">Número de estudiantes que realizaron Prueba de Flexibilidad.</label>
    </td>
    <td>
      <input type="number" name="total_fisica_flexibilidad" id="total_fisica_flexibilidad">
    </td>
  </tr>
  <tr>
    <td>
      <label for="total_fisica_fuerza_muscular">Número de estudiantes que realizaron Prueba de Fuerza Muscular.</label>
    </td>
    <td>
      <input type="number" name="total_fisica_fuerza_muscular" id="total_fisica_fuerza_muscular">
    </td>
  </tr>
  <tr>
    <td>
      <label for="total_fisica_resistencia_fisica">Número de estudiantes que realizaron Prueba de Resistencia Fisica.</label>
    </td>
    <td>
      <input type="number" name="total_fisica_resistencia_fisica" id="total_fisica_resistencia_fisica">
    </td>
  </tr>
  <tr>
    <td>
      <label for="total_fisica_total_est">Total de estudiantes atendidos.</label>
    </td>
    <td>
      <input type="number" name="total_fisica_total_est" id="total_fisica_total_est">
    </td>
  </tr>
  <tr>
    <td>
      <label for="total_fisica_estudiantes_exito">Estudiantes con éxito en cumplimiento de objetivos.</label>
    </td>
    <td>
      <input type="number" name="total_fisica_estudiantes_exito" id="total_fisica_estudiantes_exito">
    </td>
  </tr>
</table>

<h2>Atención Grupal(Virtual o presencial)</h2>
<table>
  <tr>
    <td>
      <label for="total_fisica_registro_sg">Número de estudiantes registrados a sesiones grupales:</label>
    </td>
    <td>
      <input type="number" name="total_fisica_registro_sg" id="total_fisica_registro_sg">
    </td>
  </tr>
  <tr>
    <td>
      <label for="total_fisica_asistencia_sg">Número de estudiantes asistentes a sesiones grupales:</label>
    </td>
    <td>
      <input type="number" name="total_fisica_asistencia_sg" id="total_fisica_asistencia_sg">
    </td>
  </tr>
</table>

<h2>Recuento total de estudiantes (AFIS)</h2>
<table>
  <tr>
    <td>
      <label for="fisica_total_registrados">Cuantos se registraron</label>
    </td>
    <td>
      <input type="number" name="fisica_total_registrados" id="fisica_total_registrados">
    </td>
    <td>
      <label for="total_asistencia">Asistentes:</label>
    </td>
    <td>
      <input type="number" name="fisica_total_asistencia" id="fisica_total_asistencia">
    </td>
  </tr>
</table>

<button id="descargar">Descargar reporte</button>
</div>
