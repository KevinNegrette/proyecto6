let formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(e){
    e.preventDefault();

    let nota = document.getElementById("nota").value;

    // Prueba de verificación
    console.log(nota);
    // Prueba de verificación con el tipo de dato.
    console.log(typeof nota);
    let resultado = document.getElementById("resultado");

    nota = parseFloat(nota);
    console.log(nota);
    console.log(typeof nota);

    if (nota > 5 || nota < 0) {
        // Cambia el contenido de la variable "resultado" la cual es un párrafo en HTML
        resultado.textContent = "No es una nota válida";
        // Modifica el color del contenido de la variable "resultado"
        resultado.style.color = "orange";
    } else if(nota >= 3){
        resultado.textContent = "Aprobó"
        resultado.style.color = "green";
    } else{
        resultado.textContent = "No aprobó"
        resultado.style.color = "red";
    }
})