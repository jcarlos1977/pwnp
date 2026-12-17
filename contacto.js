// =======================================
// CONTACTO.JS — PHONE, EMAIL AND QUOTE FORM
// Change the phone and email HERE ONLY: the whole page uses them.
// =======================================

const CONTACT = {
    // Business phone
    phone: "(863) 261-4583",
    // Leave empty "" until there is a business email (the email button hides)
    email: "elcomando1977@yahoo.com",
    // WhatsApp number of the business. Leave empty "" to hide the WhatsApp button.
    // Example: whatsapp: "(863) 555-0100"
    whatsapp: "",
    // Google review link of the business (from its Google Business Profile → "Ask for reviews").
    // Leave empty "" to hide the reviews section.
    // Example: googleReviewUrl: "https://g.page/r/XXXXXXXX/review"
    googleReviewUrl: "https://g.page/r/CUgB04UiuhV-EBM/review"
};

// Text messages (SMS) only work from a phone, so that button shows only on phones
function isPhone() {
    const ua = navigator.userAgent || "";
    return /Android|iPhone|iPod|iPad|Mobile/i.test(ua) ||
        (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);   // iPad shows as Mac
}

// "(863) 555-0100" → "+18635550100" for tel: and sms: links
function phoneDigits(p) {
    const d = String(p || "").replace(/\D/g, "");
    return d.length === 10 ? "+1" + d : (d ? "+" + d : "");
}

function applyContact() {
    const digits = phoneDigits(CONTACT.phone);

    document.querySelectorAll(".js-call").forEach(a => { a.href = "tel:" + digits; });
    document.querySelectorAll(".js-sms").forEach(a => { a.href = "sms:" + digits; });
    document.querySelectorAll(".js-phone-text").forEach(el => { el.textContent = CONTACT.phone; });

    document.querySelectorAll(".js-email-link").forEach(a => {
        a.href = "mailto:" + CONTACT.email;
        a.textContent = CONTACT.email;
        a.hidden = !CONTACT.email;
    });
    document.querySelectorAll(".js-email-btn").forEach(b => { b.hidden = !CONTACT.email; });
    document.querySelectorAll(".js-sms-btn").forEach(b => { b.hidden = !isPhone(); });
    document.querySelectorAll(".js-wa-btn").forEach(b => { b.hidden = !CONTACT.whatsapp; });

    // Google reviews: the section, the menu link and the footer link show only with a link
    const hasReviews = /^https?:\/\//.test(CONTACT.googleReviewUrl || "");
    document.querySelectorAll(".js-review").forEach(a => {
        a.href = hasReviews ? CONTACT.googleReviewUrl : "#";
        a.hidden = !hasReviews;
    });
    const reviews = document.getElementById("reviews");
    if (reviews) reviews.hidden = !hasReviews;
    document.querySelectorAll(".js-review-nav").forEach(a => { a.hidden = !hasReviews; });

    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
}


// =======================================
// QUOTE FORM → opens Messages or Email with everything filled in
// =======================================

let sendMode = "sms";

function quoteMessage() {
    const v = id => document.getElementById(id).value.trim();
    const services = [...document.querySelectorAll('input[name="q_service"]:checked')]
        .map(c => tr(c.value));

    const lines = [
        tr("Hello, I would like a quote."),
        `${tr("Name")}: ${v("q_name")}`,
        `${tr("Phone")}: ${v("q_phone")}`
    ];
    if (v("q_city")) lines.push(`${tr("Address or city")}: ${v("q_city")}`);
    if (services.length) lines.push(`${tr("Service")}: ${services.join(", ")}`);
    if (v("q_msg")) lines.push("", v("q_msg"));
    return lines.join("\n");
}

function sendQuote(e) {
    e.preventDefault();
    const err = document.getElementById("formError");
    err.textContent = "";

    if (!document.getElementById("q_name").value.trim() || !document.getElementById("q_phone").value.trim()) {
        err.textContent = tr("Write your name and phone so we can call you back.");
        return;
    }

    const body = quoteMessage();

    if (sendMode === "whatsapp" && CONTACT.whatsapp) {
        // wa.me needs only digits: 1 + area code + number
        const wa = phoneDigits(CONTACT.whatsapp).replace("+", "");
        window.open(`https://wa.me/${wa}?text=${encodeURIComponent(body)}`, "_blank");
    } else if (sendMode === "email" && CONTACT.email) {
        const subject = tr("Quote request") + " - " + document.getElementById("q_name").value.trim();
        window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    } else {
        // "?&body=" works on both iPhone and Android
        window.location.href = `sms:${phoneDigits(CONTACT.phone)}?&body=${encodeURIComponent(body)}`;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    applyContact();

    const form = document.getElementById("quoteForm");
    form.querySelectorAll("button[data-send]").forEach(b =>
        b.addEventListener("click", () => { sendMode = b.dataset.send; })
    );
    form.addEventListener("submit", sendQuote);
});