const logo = document.querySelector('.logo');

document.querySelector('.logo-container').addEventListener('mousemove', e => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    logo.style.webkitMaskImage = `radial-gradient(circle 80px at ${x}px ${y}px, rgba(0,0,0,1) 99%, rgba(0,0,0,0) 100%)`;
    logo.style.maskImage = `radial-gradient(circle 80px at ${x}px ${y}px, rgba(0,0,0,1) 99%, rgba(0,0,0,0) 100%)`;
});

document.querySelector('.logo-container').addEventListener('mouseleave', () => {
    logo.style.webkitMaskImage = `radial-gradient(circle 0px at 0 0, rgba(0,0,0,1) 99%, rgba(0,0,0,0) 100%)`;
    logo.style.maskImage = `radial-gradient(circle 0px at 0 0, rgba(0,0,0,1) 99%, rgba(0,0,0,0) 100%)`;
});