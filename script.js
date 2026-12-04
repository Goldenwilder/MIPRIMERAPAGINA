const SUPABASE_URL = "https://chgwcnlvtgrcjgcgopms.supabase.co";
const SUPABASE_KEY = "sb_publishable_uqHcKFAclTObWda8vbpPvQ_ceJQOzZa";

const formulario = document.getElementById("formulario");
const respuesta = document.getElementById("respuesta");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

document.getElementById("year").textContent = new Date().getFullYear();

navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
});

navMenu.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
    }
});

formulario.addEventListener("submit", async (event) => {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim() || null;
    const mensaje = document.getElementById("mensaje").value.trim() || null;
    const boton = formulario.querySelector('button[type="submit"]');

    respuesta.classList.remove("is-error");
    respuesta.textContent = "Enviando mensaje...";
    boton.disabled = true;

    if (!window.supabase) {
        respuesta.textContent = "El formulario no está disponible en este momento.";
        respuesta.classList.add("is-error");
        boton.disabled = false;
        return;
    }

    try {
        const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
        const { error } = await supabase
            .from("contactos")
            .insert([{ nombre, correo, mensaje }]);

        if (error) {
            throw error;
        }

        respuesta.textContent = "¡Mensaje guardado correctamente!";
        formulario.reset();
    } catch (error) {
        console.error("Error al guardar el formulario:", error);
        respuesta.textContent = "No se pudo enviar el mensaje. Inténtalo nuevamente.";
        respuesta.classList.add("is-error");
    } finally {
        boton.disabled = false;
    }
});