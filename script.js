document.addEventListener("DOMContentLoaded", () => {
    const images = document.querySelectorAll('.poster-img');
    const container = document.querySelector('.container');

    // Efecto de entrada "Informe Militar"
    container.style.opacity = 0;
    setTimeout(() => {
        container.style.transition = 'opacity 1s ease-in';
        container.style.opacity = 1;
    }, 200);

    // Mensaje consola
    console.log("%c CANSERBERO: GUÍA PARA LA ACCIÓN - SISTEMA ONLINE", "background: #D92525; color: #fff; padding: 5px; font-weight: bold;");

    // Pequeño efecto aleatorio en las imágenes (estilo estática)
    setInterval(() => {
        const randomImg = images[Math.floor(Math.random() * images.length)];
        if(randomImg) {
            randomImg.style.filter = "grayscale(100%) contrast(150%) brightness(120%)";
            setTimeout(() => {
                randomImg.style.filter = "grayscale(100%) contrast(120%)";
            }, 100);
        }
    }, 3000);
});