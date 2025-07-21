<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Consulta de Área Nutricion</title>
<link rel="stylesheet" type="text/css" href="../Admin/admin-css/buttons.css">
<link rel="stylesheet" type="text/css" href="../Admin/admin-css/admin_editar_n.css">
</head>
<body>
<div class="header-images">
       <div class="logo-left">
           <img src="../fotos/facultad_medicina.jpeg" alt="FACULTAD MEDICINA">
       </div>
        
       <div class="logo-center">
          <img src="../fotos/password.jpeg" alt="PASSWORD">
      </div>
      
      <div class="logo-right">
          <img src="../fotos/Preventiva.png" alt="PREVENTIVA">
       </div>
</div>
<div class="home-button-container">
    <a href="./menu.html" class="home-button">Menú Principal</a>
</div>

<div class="container">
<h1>Informe Mensual</h1>
   <h2>Consultar informes anteriores</h2>
<div class="header-container">
  <div class="contenido-central">
    <h3>Área: Salud Fisica</h3>
    <h3><span id="fechaActual"></span></h3>

  </div>
  
</div>
<form action="php/update_nutricion.php" method="GET">
<div class="elec-fechas">
    <div class="form-group">
      <label>Seleccionar mes a consultar:</label>
      <input type="month" id="fechaMes" name="fechain" required>
    </div>

  <div class="fecha-col">
    <button id="btnBuscar">Buscar</button>
  </div>
</div>

<div class="btn-modificar">
    <a href="#" class="modificar">Modificar</a>
</div>


  <h2>Atención Individual (Virtual o presencial)</h2>
  <table>
    <tr>
      <td>
        <label for="primera_vez">Numero de estudiantes atendidos por primera vez en el mes. </label>
        
      </td>
      <td>
       <input type="number" name="total_primera_vez" id="primera_vez">
      </td>
    </tr>
    <tr>
      <td>
        <label for="expedientes">Número de expedientes realizados de estudiantes de primera vez en el mes. </label>

      </td>
      <td>
         <input type="number" name="total_expedientes" id="expedientes">
      </td>
    </tr>
    <tr>
      <td>
       <label for="subs_estudiantes">Número de estudiantes atendidos de manera subsecuente. </label>
      </td>
      <td>
<input type="number" name="total_subs_estudiantes" id="subs_estudiantes">
      </td>
    </tr>
    <tr>
        <td>
             <label for="subs_atenciones">Número de atenciones subsecuentes. </label>
        </td>
        <td>
          <input type="number" name="total_subs_atenciones" id="subs_atenciones">
        </td>
    </tr>
    <tr>
        <td>
        <label for="total_est">Total de estudiantes atendidos. </label>
        </td>
        <td>
          <input type="number" name="total_total_est" id="total_est">
        </td>
    </tr>
    <tr>
        <td>
          <label for="total_atenciones">Total de atenciones:</label>
        </td>

        <td>
        <input type="number" name="total_total_atenciones" id="total_atenciones">
        </td>

    </tr>
  </table>

   <h2>Pruebas InBody realizadas a los estudiantes.</h2>
<table cellpadding="8" cellspacing="0">
  <tr>
    <td><strong>Pruebas totales:</strong></td>
    <td colspan="2"><input type="number" name="inbody_pruebas_totales" id="inbody_pruebas_totales"></td>
  </tr>
  <tr>
    <td rowspan="5"><strong>Tipo de resultado:</strong></td>
    <td><label for="tipo_obeso_sarcopenico">Obeso sarcopenico</label></td>
    <td><input type="number" name="tipo_obeso_sarcopenico" id="tipo_obeso_sarcopenico"></td>
  </tr>
  <tr>
    <td><label for="tipo_obeso">Obeso</label></td>
    <td><input type="number" name="tipo_obeso" id="tipo_obeso"></td>
  </tr>
    <tr>
    <td>
      <label for="tipo_atletico">Atletico</label>
    </td>
    <td>
      <input type="number" name="tipo_atletico" id="tipo_atletico">
    </td>
  </tr>
  <tr>
    <td><label for="tipo_equilibrado">Equilibrado</label></td>
    <td><input type="number" name="tipo_equilibrado" id="tipo_equilibrado"></td>
  </tr>

  <tr>
    <td>
      <label for="tipo_otro">Otros</label>
    </td>
    <td>
      <input type="number" name="tipo_otro" id="tipo_otro">
    </td>
  </tr>
</table>

  <h2>Atención Grupal(Virtual o presencial)</h2>
  <table>
  <tr>
    <td>
      <label for="reg_grupal">Número de estudiantes registrados a sesiones grupales:</label>
    </td>
    <td>
      <input type="number" name="total_reg_grupal" id="reg_grupal">
    </td>
  </tr>
  <tr>
    <td>
      <label for="asist_grupal">Número de estudiantes asistentes a sesiones grupales:</label>
    </td>
    <td>
      <input type="number" name="total_asist_grupal" id="asist_grupal">
    </td>
  </tr>
  <tr>
    <td>
      <label for="afi_calificados">Número de estudiantes que calificaron para AFI:</label>
    </td>
    <td>
      <input type="number" name="total_afi_calificados" id="afi_calificados">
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
<button id="descargar" type="submit">Descargar reporte</button>
</form>

<script src="../Admin/"></script>
</body>
</html>