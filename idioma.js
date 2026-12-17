// =======================================
// IDIOMA.JS — ENGLISH / ESPAÑOL
// The page is written in English; tr("English") gives the Spanish text when ES is on.
// To translate a new text, add one line: "English": "Español",
// =======================================

// First visit: the phone's language decides. After that, the visitor's choice is remembered.
let savedLang = null;
try { savedLang = localStorage.getItem("site_lang"); } catch (e) { /* ignore */ }
let LANG = savedLang || ((navigator.language || "").toLowerCase().startsWith("es") ? "es" : "en");

const ES = {
    "Skip to the quote form": "Ir al formulario de cotización",
    "Painting & Power Washing": "Pintura y Lavado a Presión",
    "Services": "Servicios",
    "How it works": "Cómo trabajamos",
    "Service area": "Área de servicio",
    "Get a quote": "Pida una cotización",
    "Call": "Llamar",
    "Text": "Mensaje",
    "Quote": "Cotizar",

    "Family-owned in Okeechobee, Florida": "Negocio familiar en Okeechobee, Florida",
    "We paint homes": "Pintamos casas",
    "inside and out,": "por dentro y por fuera,",
    "and wash them clean.": "y las dejamos limpias.",
    "Interior and exterior painting, stucco and wood repairs, and pressure washing for houses, driveways, patios and fences. You get a written quote before any work starts.":
        "Pintura interior y exterior, reparación de estuco y madera, y lavado a presión de casas, entradas, patios y cercas. Usted recibe una cotización por escrito antes de empezar cualquier trabajo.",
    "Call for a quote": "Llame para cotizar",
    "Send your project details": "Mándenos los detalles",

    "What we do": "Lo que hacemos",
    "Painting": "Pintura",
    "Interior painting": "Pintura interior",
    "Walls, ceilings, trim, baseboards and doors.": "Paredes, techos, molduras, zoclos y puertas.",
    "Exterior painting": "Pintura exterior",
    "Stucco, siding, block, eaves, fascia and garage doors.": "Estuco, siding, block, aleros, fascia y puertas de garage.",
    "Cabinets and details": "Gabinetes y detalles",
    "Kitchen cabinets, shutters, railings and front doors.": "Gabinetes de cocina, shutters, barandales y puertas de entrada.",
    "Exterior repairs": "Reparaciones exteriores",
    "Stucco and wood repair": "Reparación de estuco y madera",
    "Cracks, holes and soft or rotten wood fixed before painting.": "Grietas, hoyos y madera floja o podrida, reparados antes de pintar.",
    "Caulking and sealing": "Calafateo y sellado",
    "Around windows, doors and trim to keep water out.": "Alrededor de ventanas, puertas y molduras para que no entre el agua.",
    "Prep work": "Preparación",
    "Scraping, sanding and primer so the new paint lasts.": "Raspado, lijado y primer para que la pintura nueva dure.",
    "Pressure washing": "Lavado a presión",
    "House washing": "Lavado de casas",
    "Mildew, dirt and stains off walls and eaves.": "Quitamos moho, tierra y manchas de paredes y aleros.",
    "Driveways and walkways": "Entradas y banquetas",
    "Concrete and pavers back to their real color.": "El concreto y los adoquines vuelven a su color.",
    "Patios, decks and fences": "Patios, decks y cercas",
    "Cleaned and ready for stain or paint.": "Limpios y listos para stain o pintura.",

    "Call or text us": "Llámenos o mándenos un mensaje",
    "Tell us what you need painted or washed and where the house is.": "Díganos qué necesita pintar o lavar y dónde está la casa.",
    "We visit and measure": "Vamos a ver el trabajo",
    "We look at the job, take measurements and answer your questions.": "Revisamos el trabajo, tomamos medidas y contestamos sus preguntas.",
    "You get a written quote": "Recibe su cotización por escrito",
    "It lists what is included and what is not, with one clear price.": "Dice qué está incluido y qué no, con un precio claro.",
    "We do the work and clean up": "Hacemos el trabajo y limpiamos",
    "Floors and plants are covered, and we walk the job with you at the end.": "Cubrimos pisos y plantas, y al final revisamos el trabajo con usted.",

    "Why homeowners call us": "Por qué nos llaman",
    "A family business from Okeechobee, not a call center.": "Somos un negocio familiar de Okeechobee, no un centro de llamadas.",
    "Written quotes with the price, the scope and the paint we will use.": "Cotizaciones por escrito con el precio, el trabajo y la pintura que vamos a usar.",
    "We speak English and Spanish.": "Hablamos inglés y español.",
    "Registered Florida LLC.": "LLC registrada en Florida.",
    "Okeechobee and the communities around Lake Okeechobee. If you are nearby and not sure, just ask.":
        "Okeechobee y las comunidades alrededor del lago Okeechobee. Si vive cerca y no está seguro, pregúntenos.",

    "Call or text us, or fill this out and send it from your phone or email. We reply with a time to come see the job.":
        "Llámenos, mándenos un mensaje, o llene esto y envíelo desde su teléfono o email. Le contestamos con un día para ir a ver el trabajo.",
    "Your name": "Su nombre",
    "Name": "Nombre",
    "Phone": "Teléfono",
    "Address or city": "Dirección o ciudad",
    "What do you need?": "¿Qué necesita?",
    "Tell us about the job": "Cuéntenos del trabajo",
    "Send by text message": "Enviar por mensaje de texto",
    "Send by email": "Enviar por email",
    "Send by WhatsApp": "Enviar por WhatsApp",
    "This opens your messages, WhatsApp or email with everything filled in. Nothing is sent until you press send there.":
        "Esto abre sus mensajes, WhatsApp o email con todo ya escrito. No se envía nada hasta que usted presione enviar.",
    "This opens your messages or email app with everything filled in. Nothing is sent until you press send there.":
        "Esto abre sus mensajes o su email con todo ya escrito. No se envía nada hasta que usted presione enviar.",
    "Write your name and phone so we can call you back.": "Escriba su nombre y teléfono para poder llamarle.",
    "Hello, I would like a quote.": "Hola, quisiera una cotización.",
    "Service": "Servicio",
    "Quote request": "Solicitud de cotización",
    "Okeechobee, Florida": "Okeechobee, Florida"
};

function tr(text) {
    return LANG === "es" && Object.prototype.hasOwnProperty.call(ES, text) ? ES[text] : text;
}

function applyLanguage() {
    document.documentElement.lang = LANG;
    document.querySelectorAll("[data-i18n]").forEach(el => {
        el.textContent = tr(el.dataset.i18n);
    });
    const btn = document.getElementById("langBtn");
    btn.textContent = LANG === "es" ? "EN" : "ES";
    btn.setAttribute("aria-label", LANG === "es" ? "English" : "Español");
    document.title = LANG === "es"
        ? "Sanchez Painting & Power Washing | Pintura y lavado a presión en Okeechobee, FL"
        : "Sanchez Painting & Power Washing | Okeechobee, FL";
}

document.addEventListener("DOMContentLoaded", () => {
    applyLanguage();
    document.getElementById("langBtn").addEventListener("click", () => {
        LANG = LANG === "es" ? "en" : "es";
        try { localStorage.setItem("site_lang", LANG); } catch (e) { /* ignore */ }
        applyLanguage();
    });
});