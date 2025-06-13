<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Registro de Área Nutriciona</title>
<link rel="stylesheet" type="text/css" href="./css/Nutricion.css">
</head>
<body>
<div class="header-images">
       <div class="logo-left">
           <img src="./fotos/facultad_medicina.jpeg" alt="FACULTAD MEDICINA">
       </div>
        
       <div class="logo-center">
          <img src="./fotos/password.jpeg" alt="PASSWORD">
      </div>
      
      <div class="logo-right">
          <img src="./fotos/Preventiva.png" alt="PREVENTIVA">
       </div>
</div>

<form action="./php/select_nutri.php" method="GET">
<div class ="container">
<h1>Informe Mensual</h1>
<div class="header-container">
  <div class="contenido-central">
    <h3>Área: Salud Nutricional</h3>
    <h2>Consultar informes anteriores</h2>
<form method="GET">
  <label for="inicio">Desde:</label>
  <input type="month" name="inicio" required>

  <label for="fin">Hasta:</label>
  <input type="month" name="fin" required>

  <button type="submit">Buscar</button>
</form>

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
             <label for="subs_atenciones">Número de atenciones subsecuentes. </label>
        </td>
        <td>
          <input type="number" name="subs_atenciones" id="subs_atenciones">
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
          <label for="total_atenciones">Total de atenciones:</label>
        </td>

        <td>
        <input type="number" name="total_atenciones" id="total_atenciones">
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

<h2>Registra tus AFIS</h2>
<table>
  <tr>
    <td>
      <label for="afi_fecha">Fecha:</label>
    </td>
    <td>
      <input type="date" name="afi_fecha[]" id="afi_fecha">
    </td>
    <td>
      <label for="afi_nombre">Nombre AFI:</label>
    </td>
    <td>
      <input type="text" name="afi_nombre[]" id="afi_nombre">
    </td>
      <td>
      <label for ="registrado">Cuantos se registraron</label>
    </td>
    <td>
      <input type="number" name="registrado[]" id="registrado">
    </td>
    <td>
      <label for="afi_asist">Asistentes:</label>
    </td>
    <td>
      <input type="number" name="afi_asist[]" id="afi_asist">
    </td>
  </tr>

  <!-- AFIS 2 -->
<tr>
    <td>
      <label for="afi_fecha">Fecha:</label>
    </td>
    <td>
      <input type="date" name="afi_fecha[]" id="afi_fecha">
    </td>
    <td>
      <label for="afi_nombre">Nombre AFI:</label>
    </td>
    <td>
      <input type="text" name="afi_nombre[]" id="afi_nombre">
    </td>
      <td>
      <label for ="registrado">Cuantos se registraron</label>
    </td>
    <td>
      <input type="number" name="registrado[]" id="registrado">
    </td>
    <td>
      <label for="afi_asist">Asistentes:</label>
    </td>
    <td>
      <input type="number" name="afi_asist[]" id="afi_asist">
    </td>
  </tr>

    <!-- AFIS 3 -->

    <tr>
    <td>
      <label for="afi_fecha">Fecha:</label>
    </td>
    <td>
      <input type="date" name="afi_fecha[]" id="afi_fecha">
    </td>
    <td>
      <label for="afi_nombre">Nombre AFI:</label>
    </td>
    <td>
      <input type="text" name="afi_nombre[]" id="afi_nombre">
    </td>
    <td>
      <label for ="registrado">Cuantos se registraron</label>
    </td>
    <td>
      <input type="number" name="registrado[]" id="registrado">
    </td>
    <td>
      <label for="afi_asist">Asistentes:</label>
    </td>
    <td>
      <input type="number" name="afi_asist[]" id="afi_asist">
    </td>
  </tr>
  <tr>
  <td colspan="8"> 
    <label for="afi_notas">Comentarios:</label><br>
    <textarea name="afi_notas" id="afi_notas" rows="4" style="width: 100%;"></textarea>
  </td>
</tr>

</table>
</div>


  <button type="submit">Guardar</button>
</form>

<script src="scripts/nutricion.js"></script>
</body>
</html>
