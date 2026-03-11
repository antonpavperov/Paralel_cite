const logo = document.querySelector('.logo');
const logoContainer = document.querySelector('.logo-container');

// Параметры фонарика
const LIGHT_CONFIG = {
    radius: 80,
    softness: 120, // мягкость краёв
    glowIntensity: 0.3,
};

let mouseX = 0;
let mouseY = 0;
let animationFrameId = null;
let isMouseOver = false;

const setMaskImage = (x, y, opacity = 1) => {
    const gradient = `radial-gradient(
        circle ${LIGHT_CONFIG.radius}px at ${x}px ${y}px,
        rgba(0, 0, 0, ${opacity}) 0%,
        rgba(0, 0, 0, ${opacity * 0.8}) ${LIGHT_CONFIG.radius}px,
        rgba(0, 0, 0, 0) ${LIGHT_CONFIG.softness}px
    )`;

    logo.style.webkitMaskImage = gradient;
    logo.style.maskImage = gradient;
};

const animate = () => {
    if (isMouseOver) {
        setMaskImage(mouseX, mouseY);
        animationFrameId = requestAnimationFrame(animate);
    }
};


// Mouse events
logoContainer.addEventListener('mousemove', (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;

    if (!isMouseOver) {
        isMouseOver = true;
        animate();
    }
});

logoContainer.addEventListener('mouseleave', () => {
    isMouseOver = false;
    if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
    }
    setMaskImage(0, 0, 0);
});

// Touch events for mobile
logoContainer.addEventListener('touchstart', (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const touch = e.touches[0];
    mouseX = touch.clientX - rect.left;
    mouseY = touch.clientY - rect.top;
    isMouseOver = true;
    animate();
});

logoContainer.addEventListener('touchmove', (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const touch = e.touches[0];
    mouseX = touch.clientX - rect.left;
    mouseY = touch.clientY - rect.top;
    // Не запускаем animate повторно, оно уже крутится
});

logoContainer.addEventListener('touchend', () => {
    isMouseOver = false;
    if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
    }
    setMaskImage(0, 0, 0);
});