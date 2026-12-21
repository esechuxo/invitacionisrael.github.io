// ==========================================
// CONFIGURACIÓN DE FECHA OBJETIVO DEL EVENTO
// ==========================================
const EVENT_DATE = "2027-01-02T16:00:00";

document.addEventListener("DOMContentLoaded", () => {
    initCountdown();
    initConfetti();
    initScrollHeader();
});

// ==========================================
// 1. CUENTA REGRESIVA (LIVE COUNTDOWN)
// ==========================================
function initCountdown() {
    const detailsSection = document.querySelector(".details-section");
    if (!detailsSection) return;

    // Crear contenedor para el contador
    const countdownEl = document.createElement("div");
    countdownEl.className = "countdown-container";
    countdownEl.innerHTML = `
        <div class="countdown-timer">
            <div class="time-box"><span id="days">00</span><label>Días</label></div>
            <div class="time-box"><span id="hours">00</span><label>Horas</label></div>
            <div class="time-box"><span id="minutes">00</span><label>Minutos</label></div>
            <div class="time-box"><span id="seconds">00</span><label>Segundos</label></div>
        </div>
    `;
    detailsSection.appendChild(countdownEl);

    const targetDate = new Date(EVENT_DATE).getTime();

    function update() {
        const now = new Date().getTime();
        const diff = targetDate - now;

        if (diff <= 0) {
            countdownEl.innerHTML = `<p class="countdown-expired">¡El gran día ha llegado!</p>`;
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById("days").textContent = String(days).padStart(2, "0");
        document.getElementById("hours").textContent = String(hours).padStart(2, "0");
        document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
        document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
    }

    update();
    setInterval(update, 1000);
}

// ==========================================
// 2. EFECTO CONFETI LIGERO AL CARGAR (NON-BLOCKING)
// ==========================================
function initConfetti() {
    const canvas = document.createElement("canvas");
    canvas.id = "confetti-canvas";
    canvas.style.position = "fixed";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.width = "100vw";
    canvas.style.height = "100vh";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "9999";
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const colors = ["#112250", "#3B507D", "#BEB7A7", "#E7E2CE", "#F5F4F0"];
    const particles = [];
    const particleCount = 45; // Ligero y sutil

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height - height,
            r: Math.random() * 6 + 4,
            d: Math.random() * particleCount,
            color: colors[Math.floor(Math.random() * colors.length)],
            tilt: Math.random() * 10 - 10,
            tiltAngleIncremental: Math.random() * 0.07 + 0.05,
            tiltAngle: 0
        });
    }

    let animationId;
    let startTime = Date.now();
    const duration = 4000; // Dura 4 segundos y se limpia

    function draw() {
        ctx.clearRect(0, 0, width, height);

        particles.forEach((p) => {
            ctx.beginPath();
            ctx.lineWidth = p.r / 2;
            ctx.strokeStyle = p.color;
            ctx.fillStyle = p.color;
            p.tiltAngle += p.tiltAngleIncremental;
            p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
            p.x += Math.sin(p.d);
            
            let tiltX = p.x + p.tilt;
            ctx.fillRect(tiltX, p.y, p.r, p.r + p.tilt / 3);
        });

        // Limpiar al terminar duración o si salen de pantalla
        if (Date.now() - startTime < duration) {
            animationId = requestAnimationFrame(draw);
        } else {
            cleanup();
        }
    }

    function cleanup() {
        cancelAnimationFrame(animationId);
        if (canvas.parentNode) {
            canvas.parentNode.removeChild(canvas);
        }
    }

    animationId = requestAnimationFrame(draw);
}

// ==========================================
// 3. HEADER SCROLL EFFECT WITH HYSTERESIS
// ==========================================
function initScrollHeader() {
    const header = document.querySelector(".hero");
    if (!header) return;

    let ticking = false;

    window.addEventListener("scroll", () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                // Histéresis: se activa al pasar de 40px y se desactiva al bajar de 15px
                if (scrollY > 40) {
                    header.classList.add("scrolled");
                } else if (scrollY < 15) {
                    header.classList.remove("scrolled");
                }
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}
