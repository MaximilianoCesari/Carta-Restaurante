// Captura el formulario
const form = document.getElementById("formulario");
const respuesta = document.getElementById("respuesta");

form.addEventListener("submit", function(event) {
  event.preventDefault(); // Evita recargar la página

const nombre = document.getElementById("nombre").value;
const correo = document.getElementById("correo").value;

if (nombre && correo) {
    respuesta.textContent = `✅ Gracias ${nombre}, tu mensaje ha sido enviado con éxito.`;
    respuesta.style.color = "green";
    form.reset();
    } else {
    respuesta.textContent = "❌ Por favor, completa los campos obligatorios.";
    respuesta.style.color = "red";
    }
});


// ==== EFECTO SCROLL REVEAL ====

// Seleccionamos elementos que queremos animar al entrar en pantalla
const elementos = document.querySelectorAll(".card, .testimonial");

function mostrarAlHacerScroll() {
    const triggerBottom = window.innerHeight * 0.8; // 80% de la pantalla
    elementos.forEach(el => {
    const boxTop = el.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      el.classList.add("visible"); // se activa animación CSS
    }
    });
}

window.addEventListener("scroll", mostrarAlHacerScroll);

// Ejecutar al cargar por si ya hay elementos en pantalla
mostrarAlHacerScroll();
