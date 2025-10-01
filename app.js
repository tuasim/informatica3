// ========================== CARRUSEL ==========================
const slides = document.querySelectorAll('.slides img');
const dots = document.querySelectorAll('.dot');


let currentIndex = 0;


function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.style.display = (i === index) ? 'block' : 'none';
  });


  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}


function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
}


// Inicializar carrusel
if (slides.length > 0 && dots.length > 0) {
  showSlide(currentIndex);
  setInterval(nextSlide, 4000);


  // Dots clicables
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      currentIndex = i;
      showSlide(currentIndex);
    });
  });
}


// ========================== CARDS ==========================
const cards = document.querySelectorAll('.card');


cards.forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('flipped');
  });
});


// ========================== FORMULARIO ==========================
// Solo si existe el botón en HTML
const btnTurno = document.getElementById("btn-turno");
const formulario = document.getElementById("formulario");


if (btnTurno && formulario) {
  btnTurno.addEventListener("click", function() {
    if (formulario.style.display === "none" || formulario.style.display === "") {
      formulario.style.display = "block"; // mostrar
      formulario.scrollIntoView({ behavior: "smooth" });
    } else {
      formulario.style.display = "none"; // ocultar si ya está abierto
    }
  });
}


// ========================== ALERT DE BIENVENIDA ==========================
window.addEventListener('load', function() {
  setTimeout(function() {
    alert("¡Bienvenidos al Centro de Salud Islas Malvinas! 😊");
  }, 2000); // 2 segundos después de cargar la página
});
// ========================== LOGIN ==========================
const loginForm = document.getElementById("loginForm");
const mensajeError = document.getElementById("mensaje-error");


// Usuario y contraseña //
const usuarioCorrecto = "caps";
const passwordCorrecto = "salud123";


if (loginForm) {
  loginForm.addEventListener("submit", function(e) {
    e.preventDefault(); // evita recargar la página


    const usuario = document.getElementById("usuario").value;
    const password = document.getElementById("password").value;


    if (usuario === usuarioCorrecto && password === passwordCorrecto) {
      alert("✅ Bienvenido al Centro de Salud Islas Malvinas");
      document.getElementById("login").style.display = "none"; // oculta login
      document.querySelector("header").style.display = "block"; // muestra la página
      document.querySelector("nav").style.display = "block";
    } else {
      mensajeError.style.display = "block"; // muestra error
    }
  });
}