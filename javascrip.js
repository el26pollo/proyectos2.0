const fotos = document.querySelectorAll('.foto');

fotos.forEach(foto => {
    foto.addEventListener('mouseover', () => {
        foto.style.zIndex = 10;
    });
    foto.addEventListener('mouseout', () => {
        foto.style.zIndex = 1;

    });
});



