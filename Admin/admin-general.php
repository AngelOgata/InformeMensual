<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Consulta de Área Nutriciona</title>
<link rel="stylesheet" type="text/css" href="../Admin/admin-css/admin-general.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.29/jspdf.plugin.autotable.min.js"></script>

</head>
<body>
<div class="header-images">
       <div class="logo-left">
           <img src="../fotos/logoFacmed.png" alt="FACULTAD MEDICINA" id="miLogoFacultad">
       </div>
        
       <div class="logo-center">
          <img src="../fotos/password_medica.png" alt="PASSWORD" id="miLogo">
      </div>
      
      <div class="logo-right">
          <img src="../fotos/logoPreventiva.png" alt="PREVENTIVA" id="miLogoPreventiva">
       </div>
</div>
<div class="home-button-container">
        <button class="preview-btn" onclick="window.location.href='../Admin/admin.html'">
        Menu Principal
    </button> 
    <button id="nutri" class="btn-nutri" onclick="cargarReporte('admin-layouts/admin_n.html')">Nutricion</button>
    <button id="fisica" class="btn-fisica" onclick="cargarReporte('admin-layouts/admin_f.php')">Fisica</button>
    <button id="medica" class="btn-medica" onclick="cargarReporte('admin-layouts/admin_m.php')">Medica</button>
    <button id="todas" class="btn-todas" onclick="cargarReporte('admin-layouts/sumaTodos.html')">Todas las areas</button>
</div>

<div id="container" class="container">
</div>

<script src="../Admin/js/admin-nutricion.js"></script>
<script src="../Admin/js/cargar_reporte.js"></script>
</body>
</html>
