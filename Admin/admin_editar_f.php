<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Consulta de Área Salud Fisica</title>
<link rel="stylesheet" type="text/css" href="../Admin/admin-css/buttons.css">
<link rel="stylesheet" type="text/css" href="../Admin/admin-css/admin_editar_f.css">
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
    <h3> <span id="fechaActual"></span></h3>

  </div>
  
</div>

<div class="elec-fechas">
    <div class="form-group">
      <label>Seleccionar mes a consultar:</label>
      <input type="month" id="fechaMes">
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
          <label for="total_cum">Estudiantes con éxito en cumplimiento de objetivos.</label>
        </td>

        <td>
        <input type="number" name="total_cum" id="total_cum">
        </td>

    </tr>
        <tr>
        <td>
          <label for="total_atendidos">Total de estudiantes atendidos.</label>
        </td>

        <td>
        <input type="number" name="total_atendidos" id="total_atendidos">
        </td>

    </tr>
        </tr>

  </table>

    <h2>Pruebas Fisicas</h2>

<table>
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
  <tr>
    <td>
      <label for="afi_calificados">Número de estudiantes que calificaron para AFI:</label>
    </td>
    <td>
      <input type="number" name="afi_calificados" id="afi_calificados">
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


<script src="../Admin/"></script>
</body>
</html>