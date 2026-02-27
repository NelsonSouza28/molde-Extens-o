// app.js - Motor de Interatividade TrilhaTech

document.addEventListener("DOMContentLoaded", () => {
    // 1. Alternador de Tema (Dark/Light Mode)
    const themeToggle = document.getElementById("theme-toggle");
    const body = document.body;
    
    // Verifica a preferência salva ou do sistema
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
        body.setAttribute("data-theme", savedTheme);
        themeToggle.textContent = savedTheme === "light" ? "🌙 Escuro" : "☀️ Claro";
    }

    themeToggle.addEventListener("click", () => {
        const currentTheme = body.getAttribute("data-theme");
        const newTheme = currentTheme === "light" ? "dark" : "light";
        
        body.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
        themeToggle.textContent = newTheme === "light" ? "🌙 Escuro" : "☀️ Claro";
    });

    // 2. Animações de Scroll (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target); // Anima apenas uma vez
            }
        });
    }, observerOptions);

    // Seleciona todos os elementos com a classe 'reveal' e começa a observar
    document.querySelectorAll(".reveal").forEach(el => {
        observer.observe(el);
    });
});