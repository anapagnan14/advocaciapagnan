// =====================================================
// MENU MOBILE
// =====================================================

const menuButton = document.getElementById("menu");
const nav = document.getElementById("nav");

if (menuButton) {

    menuButton.addEventListener("click", () => {

        nav.classList.toggle("active");

    });

}

// =====================================================
// FECHAR MENU AO CLICAR EM UM LINK
// =====================================================

document.querySelectorAll("#nav a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

    });

});

// =====================================================
// HEADER SCROLL
// =====================================================

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});

// =====================================================
// BOTÃO VOLTAR AO TOPO
// =====================================================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

if (backToTop) {

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

}

// =====================================================
// ANIMAÇÃO DAS SEÇÕES
// =====================================================

const fadeElements = document.querySelectorAll(
    ".highlight-card, .about-image, .about-content, .area-card, .process-card, .contact-info, .contact-form"
);

fadeElements.forEach(el => {

    el.classList.add("fade-up");

});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});

fadeElements.forEach(el => {

    observer.observe(el);

});

// =====================================================
// FORMULÁRIO -> WHATSAPP
// =====================================================

const form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const telefone = document.getElementById("telefone").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        const texto = `Olá, Dra. Jorgiane!

Meu nome é ${nome}.

Telefone: ${telefone}
E-mail: ${email}

Descrição do caso:

${mensagem}`;

        const numero = "5546991210909";

        const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

        window.open(url, "_blank");

    });

}