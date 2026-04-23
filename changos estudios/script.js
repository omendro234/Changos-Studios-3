
/* =========================
   🌙 MODO OSCURO
========================= */
function modoOscuro() {
    document.body.classList.toggle("dark");
}

/* =========================
   ✨ ANIMACIÓN SCROLL
========================= */
const elementos = document.querySelectorAll('.oculto');

function mostrarScroll() {
    elementos.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) {
            el.classList.add('mostrar');
        }
    });
}

window.addEventListener('scroll', mostrarScroll);
mostrarScroll();

/* =========================
   ⌨️ TYPING EFFECT
========================= */
const texto = "Diseñamos experiencias web profesionales 🚀";
let i = 0;

function escribir() {
    if (i < texto.length) {
        document.getElementById("typing").innerHTML += texto.charAt(i);
        i++;
        setTimeout(escribir, 50);
    }
}

escribir();

/* =========================
   🧠 BASE DE CONOCIMIENTO
========================= */
const conocimiento = {
    precios: "Nuestros precios dependen del tipo de web 💰 (landing, tienda o app)",
    servicios: "Creamos landing pages, tiendas online y aplicaciones web 🚀",
    contacto: "Puedes escribirnos en la sección contacto 📩",
    tiempo: "Un proyecto básico toma entre 5 y 10 días ⏱️",
    seo: "Optimizamos tu web para que aparezca en Google 🔍",
    responsive: "Todas nuestras webs funcionan en celular, tablet y PC 📱💻"
};

/* =========================
   🤖 CHATBOT
========================= */
function toggleChat() {
    let body = document.getElementById("chat-body");
    let input = document.querySelector(".chat-input");

    if (body.style.display === "block") {
        body.style.display = "none";
        input.style.display = "none";
    } else {
        body.style.display = "block";
        input.style.display = "block";
    }
}

function enviarMensaje() {
    let input = document.getElementById("inputChat");
    let textoUsuario = input.value;

    if (textoUsuario === "") return;

    let chat = document.getElementById("chat-body");

    // mensaje usuario
    chat.innerHTML += `<div class="mensaje user">${textoUsuario}</div>`;

    // respuesta bot
    let respuesta = generarRespuesta(textoUsuario);

    setTimeout(() => {
        chat.innerHTML += `<div class="mensaje bot">${respuesta}</div>`;
        chat.scrollTop = chat.scrollHeight;
    }, 500);

    input.value = "";
}

/* =========================
   🧠 RESPUESTAS CON PERSONALIDAD
========================= */
function generarRespuesta(texto) {
    texto = texto.toLowerCase();
    let intro = "🐵 ChangosBot: ";

    if (texto.includes("hola"))
        return intro + "¡Hola! 👋 ¿Listo para crear una web increíble?";

    if (texto.includes("precio"))
        return intro + conocimiento.precios;

    if (texto.includes("servicio"))
        return intro + conocimiento.servicios;

    if (texto.includes("contacto"))
        return intro + conocimiento.contacto;

    if (texto.includes("tiempo"))
        return intro + conocimiento.tiempo;

    if (texto.includes("seo"))
        return intro + conocimiento.seo;

    if (texto.includes("celular") || texto.includes("responsive"))
        return intro + conocimiento.responsive;

    if (texto.includes("gracias"))
        return intro + "¡A ti! 😄 Estamos para ayudarte.";

    return intro + "Cuéntame más 🤔 así puedo ayudarte mejor.";
}

/* =========================
   🌌 PARTICLES
========================= */
particlesJS("particles-js", {
    particles: {
        number: { value: 80 },
        size: { value: 3 },
        move: { speed: 2 },
        line_linked: { enable: true }
    }
});