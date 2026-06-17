// Agrega este script antes de cerrar el </body>
const playBtn = document.querySelector('.play');
const audio = new Audio("cancion.mp3");

playBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        playBtn.textContent = '⏸';
    } else {
        audio.pause();
        playBtn.textContent = '▶';
    }
});