// CHATBOT
function toggleChat() {
    const chat = document.getElementById("chatBody");
    chat.style.display = chat.style.display === "flex" ? "none" : "flex";
}

function handleKey(event) {
    if (event.key === "Enter") sendMessage();
}

function sendMessage() {
    const input = document.getElementById("userInput");
    const messages = document.getElementById("messages");
    const userText = input.value;
    if (!userText) return;

    messages.innerHTML += `<div><strong>You:</strong> ${userText}</div>`;

    let botReply = getBotReply(userText.toLowerCase());

    setTimeout(() => {
        messages.innerHTML += `<div><strong>Toroni AI:</strong> ${botReply}</div>`;
        messages.scrollTop = messages.scrollHeight;
    }, 500);

    input.value = "";
}

function getBotReply(message) {
    if (message.includes("menu")) return "Our signature dishes include Truffle Risotto, Margherita Pizza, Penne Alfredo and Tiramisu.";
    if (message.includes("timing")) return "We are open daily from 12 PM to 11 PM.";
    if (message.includes("table")) return "You can reserve tables directly from the homepage using the table selector.";
    if (message.includes("location")) return "We are located at Ambli Road, Ahmedabad.";
    return "Thank you for contacting Toroni. Our concierge team will assist you shortly.";
}

// BACK TO TOP
const backTop = document.getElementById("backTop");
window.onscroll = () => {
    backTop.style.display = window.scrollY > 300 ? "block" : "none";
};
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// SMOOTH SCROLL NAV
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute("href"));
        target.scrollIntoView({ behavior: "smooth" });
    });
});

// HERO FADE-IN
window.onload = () => {
    document.querySelectorAll(".hero-content .fade").forEach(el => {
        el.classList.add("fade");
    });
};

// LIGHT/DARK MODE
const themeBtn = document.getElementById("themeToggle");
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    themeBtn.textContent = document.body.classList.contains("light-mode") ? "🌙" : "☀️";
});

// MOBILE MENU
const mobileMenu = document.querySelector(".mobile-menu");
mobileMenu.addEventListener("click", () => {
    document.querySelector("nav").classList.toggle("active");
});

// RESERVATION MODAL
function openReservationForm() {
    document.getElementById("reservationModal").style.display = "flex";
}

function closeReservationForm() {
    document.getElementById("reservationModal").style.display = "none";
}

function submitReservation() {
    const name = document.getElementById("resName").value.trim();
    const email = document.getElementById("resEmail").value.trim();
    const phone = document.getElementById("resPhone").value.trim();
    const tables = document.getElementById("resTableCount").value;

    if (!name || !email || !phone || !tables) {
        alert("Please fill all the details.");
        return;
    }

    alert(`Reservation confirmed!\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nTables: ${tables}`);
    closeReservationForm();

    document.getElementById("resName").value = "";
    document.getElementById("resEmail").value = "";
    document.getElementById("resPhone").value = "";
    document.getElementById("resTableCount").value = "";
}