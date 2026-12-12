function showPopup() {
    document.getElementById("popup").style.display = "flex";
}
function closePopup() {
    document.getElementById("popup").style.display = "none";
}

function copyPost() {
    const text = `🚀 I just made my FIRST Open Source Contribution!

From understanding GitHub to creating my first Pull Request — this feels unreal 🤯

✅ My name is now LIVE on a real website
✅ My GitHub graph just turned GREEN
✅ And this is just the beginning!

Huge thanks to @Parul Prashar for making this beginner-friendly 🚀

If you're starting out, THIS is your sign to begin.

🔗 Check it out: https://parulprashar.github.io/Hall-of-PRs/
🎥 Tutorial I followed: https://www.youtube.com/watch?v=DPShl8GWqS8

#FirstPR #OpenSource #GitHub #LearningInPublic`;
    navigator.clipboard.writeText(text);
    alert("Copied! Now paste it on LinkedIn 🚀");
}

function updateCounter() {
    const cards = document.querySelectorAll(".card");
    const count = cards.length;

    const counterElement = document.getElementById("counter-number");
    counterElement.textContent = count;
}

window.addEventListener("load", updateCounter);
function animateCounter(finalCount) {
    let current = 0;
    const counterElement = document.getElementById("counter-number");
    const interval = setInterval(() => {
        current += Math.ceil(finalCount / 30);
        if (current >= finalCount) {
            current = finalCount;
            clearInterval(interval);
        }
        counterElement.textContent = current;
    }, 30);
}

window.addEventListener("load", () => {
    const cards = document.querySelectorAll(".card");
    const count = cards.length;
    animateCounter(count);
});

// Animated hero network: particles drift, connect nearby nodes, and move away from the pointer.
(() => {
    const canvas = document.getElementById("network-canvas");
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const hero = canvas.parentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: -1000, y: -1000, active: false };
    let width = 0;
    let height = 0;
    let particles = [];
    let frameId = 0;

    function resize() {
        const bounds = hero.getBoundingClientRect();
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
        width = bounds.width;
        height = bounds.height;
        canvas.width = Math.round(width * pixelRatio);
        canvas.height = Math.round(height * pixelRatio);
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

        const amount = Math.max(18, Math.min(82, Math.round((width * height) / 12500)));
        particles = Array.from({ length: amount }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.42,
            vy: (Math.random() - 0.5) * 0.42,
            radius: Math.random() * 1.4 + 1.1
        }));
        draw();
    }

    function draw() {
        context.clearRect(0, 0, width, height);
        const linkDistance = width < 600 ? 105 : 145;

        for (let i = 0; i < particles.length; i++) {
            const particle = particles[i];

            if (!reduceMotion.matches) {
                if (pointer.active) {
                    const dx = particle.x - pointer.x;
                    const dy = particle.y - pointer.y;
                    const distance = Math.hypot(dx, dy);
                    if (distance > 0 && distance < 125) {
                        const force = (125 - distance) / 125 * 0.12;
                        particle.vx += dx / distance * force;
                        particle.vy += dy / distance * force;
                    }
                }

                particle.vx *= 0.995;
                particle.vy *= 0.995;
                const speed = Math.hypot(particle.vx, particle.vy);
                if (speed > 1.15) {
                    particle.vx = particle.vx / speed * 1.15;
                    particle.vy = particle.vy / speed * 1.15;
                }
                particle.x += particle.vx;
                particle.y += particle.vy;
                if (particle.x < 0 || particle.x > width) particle.vx *= -1;
                if (particle.y < 0 || particle.y > height) particle.vy *= -1;
                particle.x = Math.max(0, Math.min(width, particle.x));
                particle.y = Math.max(0, Math.min(height, particle.y));
            }

            for (let j = i + 1; j < particles.length; j++) {
                const other = particles[j];
                const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
                if (distance < linkDistance) {
                    context.beginPath();
                    context.moveTo(particle.x, particle.y);
                    context.lineTo(other.x, other.y);
                    context.strokeStyle = `rgba(139, 178, 255, ${(1 - distance / linkDistance) * 0.22})`;
                    context.lineWidth = 1;
                    context.stroke();
                }
            }

            context.beginPath();
            context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            context.fillStyle = "rgba(126, 220, 222, 0.72)";
            context.fill();
        }

        if (!reduceMotion.matches) frameId = requestAnimationFrame(draw);
    }

    hero.addEventListener("pointermove", (event) => {
        const bounds = canvas.getBoundingClientRect();
        pointer.x = event.clientX - bounds.left;
        pointer.y = event.clientY - bounds.top;
        pointer.active = true;
    }, { passive: true });
    hero.addEventListener("pointerleave", () => { pointer.active = false; }, { passive: true });
    window.addEventListener("resize", () => {
        cancelAnimationFrame(frameId);
        resize();
    }, { passive: true });
    reduceMotion.addEventListener?.("change", () => {
        cancelAnimationFrame(frameId);
        draw();
    });

    resize();
})();
