<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Consulta de Área Nutricion</title>
<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
<!-- Importamos jspdf -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.28/jspdf.plugin.autotable.min.js"></script>
<link rel="stylesheet" type="text/css" href="../Admin/admin-css/buttons.css">
<link rel="stylesheet" type="text/css" href="../Admin/admin-css/admin_editar_n.css">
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
<form id="form-nut" >
<div class="home-button-container">
    <a href="./menu.html" class="home-button">Menú Principal</a>
</div>

<div class="container">
<h1>Informe Mensual</h1>
   <h2>Consultar informe</h2>
<div class="header-container">
  <div class="contenido-central">
    <h3>Área: Salud Nutricional</h3>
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
        <label for="primera_vez">Numero de estudiantes atendidos por primera vez en el mes. </label>
        
      </td>
      <td>
       <input type="number" name="primera_vez" id="primera_vez">
      </td>
    </tr>
    <tr>
      <td>
        <label for="expedientes">Número de expedientes realizados de estudiantes de primera vez en el mes. </label>

      </td>
      <td>
         <input type="number" name="expedientes" id="expedientes">
      </td>
    </tr>
    <tr>
      <td>
       <label for="subs_estudiantes">Número de estudiantes atendidos de manera subsecuente. </label>
      </td>
      <td>
<input type="number" name="subs_estudiantes" id="subs_estudiantes">
      </td>
    </tr>
    <tr>
        <td>
        <label for="total_est">Total de estudiantes atendidos. </label>
        </td>
        <td>
          <input type="number" name="total_est" id="total_est">
        </td>
    </tr>


    <tr>
        <td>
          <label for="nutricion_estudiantes_exito">Número de estudiantes con éxito (cumplimiento de recomendaciones y mejoría de salud, así como de objetivos).</label>
        </td>

        <td>
        <input type="number" name="nutricion_estudiantes_exito" id="nutricion_estudiantes_exito">
        </td>

    </tr>

    
      <tr>
        <td>
        <label for="total_sesiones">Número total de sesiones brindadas a los estudiantes en el mes. </label>
        </td>
        <td>
          <input type="number" name="total_sesiones" id="total_sesiones">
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
      <input type="number" name="reg_grupal" id="reg_grupal">
    </td>
  </tr>
  <tr>
    <td>
      <label for="asist_grupal">Número de estudiantes asistentes a sesiones grupales:</label>
    </td>
    <td>
      <input type="number" name="asist_grupal" id="asist_grupal">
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
      <label for ="registrado">Cuantos se registraron</label>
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
      <label for ="registrado">Cuantos se registraron</label>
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
      <label for ="registrado">Cuantos se registraron</label>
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
<script src="./js/update_n.js"></script>
</body>
</html>