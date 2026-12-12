
/* ==================================
   CONFIGURACIÓN GENERAL
================================== */

// IMPORTANTE: Colocar el número con código de país.
// Perú: 51 + número de celular, sin espacios ni signos.

const CONFIG = {
    whatsapp: "51999999999",

    nombre: "Nombre del profesional",

    correo: "correo@ejemplo.com",

    ubicacion: "Lima, Perú"
};


/* ==================================
   TARIFARIO EDITABLE
================================== */

// Puedes agregar, quitar o cambiar precios.

const servicios = [

    {
        nombre: "Orientación farmacéutica",
        categoria: "CONSULTA",
        precio: "S/ 30",
        descripcion: "Orientación e información farmacéutica.",
        destacado: false
    },

    {
        nombre: "Asesoría farmacéutica",
        categoria: "ASESORÍA",
        precio: "S/ 50",
        descripcion: "Asesoría profesional según requerimiento.",
        destacado: true
    },

    {
        nombre: "Gestión de farmacia",
        categoria: "SERVICIO",
        precio: "S/ 80",
        descripcion: "Asesoría en organización y gestión.",
        destacado: false
    },

    {
        nombre: "Capacitación",
        categoria: "FORMACIÓN",
        precio: "S/ 100",
        descripcion: "Capacitación sobre temas farmacéuticos.",
        destacado: false
    },

    {
        nombre: "Información de medicamentos",
        categoria: "CONSULTA",
        precio: "S/ 25",
        descripcion: "Información y orientación sobre medicamentos.",
        destacado: false
    },

    {
        nombre: "Servicio personalizado",
        categoria: "PERSONALIZADO",
        precio: "A consultar",
        descripcion: "Precio según las características del servicio.",
        destacado: false
    }

];


/* ==================================
   GENERAR TARIFARIO
================================== */

const pricingGrid = document.getElementById("pricingGrid");

servicios.forEach((servicio) => {

    const card = document.createElement("article");

    card.className = `price-card ${servicio.destacado ? "featured" : ""}`;

    card.innerHTML = `
        <span class="price-tag">${servicio.categoria}</span>

        <h3>${servicio.nombre}</h3>

        <div class="price-value">
            ${servicio.precio}
        </div>

        <p>${servicio.descripcion}</p>

        <a href="#" class="btn btn-primary service-whatsapp">
            Consultar servicio ↗
        </a>
    `;

    const button = card.querySelector(".service-whatsapp");

    button.addEventListener("click", (e) => {

        e.preventDefault();

        const mensaje = `Hola, quisiera información sobre el servicio: ${servicio.nombre}.`;

        abrirWhatsApp(mensaje);

    });

    pricingGrid.appendChild(card);

});


/* ==================================
   FUNCIÓN WHATSAPP
================================== */

function abrirWhatsApp(mensaje = "Hola, quisiera información sobre sus servicios farmacéuticos.") {

    const numero = CONFIG.whatsapp.replace(/\D/g, "");

    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;

    window.open(url, "_blank", "noopener,noreferrer");

}


/* ==================================
   BOTONES DE WHATSAPP
================================== */

document.querySelectorAll(".whatsapp-link").forEach((boton) => {

    boton.addEventListener("click", (e) => {

        e.preventDefault();

        const mensaje = boton.dataset.message ||
            "Hola, quisiera información sobre sus servicios farmacéuticos.";

        abrirWhatsApp(mensaje);

    });

});


/* ==================================
   DATOS DE CONTACTO
================================== */

document.getElementById("emailText").textContent = CONFIG.correo;

document.getElementById("phoneText").textContent =
    "+" + CONFIG.whatsapp;

document.getElementById("locationText").textContent = CONFIG.ubicacion;

document.getElementById("year").textContent = new Date().getFullYear();


/* ==================================
   MENÚ PARA CELULARES
================================== */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const abierto = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", abierto);

    menuToggle.textContent = abierto ? "✕" : "☰";

});

document.querySelectorAll(".nav-links a").forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});
