<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Consulta de Área Salud Fisica</title>
<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
<!-- Importamos jspdf -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.28/jspdf.plugin.autotable.min.js"></script>
<link rel="stylesheet" type="text/css" href="../Admin/admin-css/buttons.css">
<link rel="stylesheet" type="text/css" href="../Admin/admin-css/admin_editar_f.css">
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

<form id="form-fisica" >

<div class="home-button-container">
    <a href="./menu.html" class="home-button">Menú Principal</a>
</div>

<div class="container">
<h1>Informe Mensual</h1>
   <h2>Consultar informe</h2>
<div class="header-container">
  <div class="contenido-central">
    <h3>Área: Salud Fisica</h3>
    <h3> <span id="fechaActual"></span></h3>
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
        <label for="fisica_primera_vez">Numero de estudiantes atendidos por primera vez en el mes. </label>
        
      </td>
      <td>
       <input type="number" name="fisica_primera_vez" id="fisica_primera_vez">.  
      </td>
    </tr>
    <tr>
      <td>
        <label for="fisica_expedientes_pvez">Número de expedientes realizados de estudiantes de primera vez en el mes. </label>

      </td>
      <td>
         <input type="number" name="fisica_expedientes_pvez" id="fisica_expedientes_pvez">
      </td>
    </tr>
    <tr>
      <td>
       <label for="fisica_subsecuentes">Número de estudiantes atendidos de manera subsecuente. </label>
      </td>
      <td>
<input type="number" name="fisica_subsecuentes" id="fisica_subsecuentes">
      </td>
    </tr>
            <tr>
        <td>
          <label for="fisica_estudiantes_exito">Estudiantes con éxito en cumplimiento de objetivos.</label>
        </td>

        <td>
        <input type="number" name="fisica_estudiantes_exito" id="fisica_estudiantes_exito">
        </td>

    </tr>
          <tr>
        <td>
          <label for="fisica_total_est">Total de estudiantes atendidos.</label>
        </td>

        <td>
        <input type="number" name="fisica_total_est" id="fisica_total_est">
        </td>

    </tr>
  </table>
  <h2>Pruebas Fisicas</h2>
<table>
        <tr>
        <td>
        <label for="suma_pruebas_fisicas">Total de pruebas realizadas con exito.</label>
        </td>
        <td>
          <input type="number" name="suma_pruebas_fisicas" id="suma_pruebas_fisicas">
        </td>
    </tr>
    <tr>
        <td>
        <label for="fisica_flexibilidad">Número de estudiantes que realizaron Prueba de Flexibilidad.</label>
        </td>
        <td>
          <input type="number" name="fisica_flexibilidad" id="fisica_flexibilidad">
        </td>
    </tr>
    <tr>
        <td>
          <label for="fisica_fuerza_muscular">Número de estudiantes que realizaron Prueba de Fuerza Muscular.</label>
        </td>

        <td>
        <input type="number" name="fisica_fuerza_muscular" id="fisica_fuerza_muscular">
        </td>

    </tr>
        <tr>
        <td>
          <label for="fisica_resistencia_fisica">Número de estudiantes que realizaron Prueba de Resistencia Fisica.</label>
        </td>

        <td>
        <input type="number" name="fisica_resistencia_fisica" id="fisica_resistencia_fisica">
        </td>

    </tr>

        </tr>

        </tr>
</table>

  <h2>Atención Grupal(Virtual o presencial)</h2>
  <table>
  <tr>
    <td>
      <label for="fisica_registro_sg">Número de estudiantes registrados a sesiones grupales:</label>
    </td>
    <td>
      <input type="number" name="fisica_registro_sg" id="fisica_registro_sg">
    </td>
  </tr>
  <tr>
    <td>
      <label for="fisica_asistencia_sg">Número de estudiantes asistentes a sesiones grupales:</label>
    </td>
    <td>
      <input type="number" name="fisica_asistencia_sg" id="fisica_asistencia_sg">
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
</table>
</div>
<button id="btnModificar" type="submit">Modificar</button>
</form>

<script src="./js/update_f.js"></script>
</body>
</html>