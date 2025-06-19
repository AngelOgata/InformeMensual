document.getElementById("form-medica").addEventListener("submit", async function(e) {
    e.preventDefault();

    const formData = new FormData(this);

    const respuesta = await fetch("./php-inserts/guardar_medica.php", {
        method: "POST",
        body: formData
    });

    const texto = await respuesta.text();
   alert(texto);
});
