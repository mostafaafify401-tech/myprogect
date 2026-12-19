const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "فتح القائمة" : "إغلاق القائمة");
    navLinks.classList.toggle("is-open", !isOpen);
});

navLinks.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
        navLinks.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "فتح القائمة");
    }
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

document.querySelector("#contact-form").addEventListener("submit", (event) => {
    event.preventDefault();
    document.querySelector("#form-status").textContent =
        "شكرًا لرسالتك! النموذج جاهز، اربطه بخدمة إرسال لتصلك الرسائل.";
    event.currentTarget.reset();
});

const loginButton = document.querySelector("#login-button");
const accountMenu = document.querySelector("#account-menu");
const accountName = document.querySelector("#account-name");
const logoutButton = document.querySelector("#logout-button");
const authModal = document.querySelector("#auth-modal");
const loginForm = document.querySelector("#login-form");
const authStatus = document.querySelector("#auth-status");

function getSession() {
    try {
        return JSON.parse(localStorage.getItem("nomu-session"));
    } catch {
        return null;
    }
}

function updateAccountUI() {
    const session = getSession();
    if (session?.email) {
        loginButton.hidden = true;
        accountMenu.hidden = false;
        accountName.textContent = session.email;
    } else {
        loginButton.hidden = false;
        accountMenu.hidden = true;
        accountName.textContent = "";
    }
}

function openAuthModal() {
    authModal.hidden = false;
    authStatus.textContent = "";
    document.body.style.overflow = "hidden";
    document.querySelector("#login-email").focus();
}

function closeAuthModal() {
    authModal.hidden = true;
    document.body.style.overflow = "";
}

loginButton.addEventListener("click", openAuthModal);
authModal.querySelectorAll("[data-close-auth]").forEach((element) => {
    element.addEventListener("click", closeAuthModal);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !authModal.hidden) {
        closeAuthModal();
    }
});

loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.querySelector("#login-email").value.trim();
    const password = document.querySelector("#login-password").value;

    if (!email || password.length < 4) {
        authStatus.textContent = "برجاء إدخال بريد صحيح وكلمة مرور من 4 أحرف على الأقل.";
        return;
    }

    localStorage.setItem("nomu-session", JSON.stringify({ email }));
    loginForm.reset();
    closeAuthModal();
    updateAccountUI();
});

logoutButton.addEventListener("click", () => {
    localStorage.removeItem("nomu-session");
    updateAccountUI();
    navLinks.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "فتح القائمة");
});

updateAccountUI();
