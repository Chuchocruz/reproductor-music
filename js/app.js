
// Se declaran las variables de los elementos del reproductor
const title_song = document.querySelector('.reproductor-m h1');


const name_artist = document.querySelector('.reproductor-m p');

const progreso = document.getElementById('progreso');

const cancion = document.getElementById('song');

const iconplay = document.getElementById('play_pausa');
const btnplay = document.querySelector('.controles button.btn-pausaplay');


const btnback = document.querySelector('.controles button.btn-atras');
const btnnext = document.querySelector('.controles button.bt-siguiente');

console.log("Titulo: ", title_song);

// Para fines practicos se usa un array 
const canciones = [
    {
        title: 'All The Way Live (SpiderMan Across the Spider Verse)',
        name: 'Metro Boomin',
        addres: '../music/All The Way Live (SpiderMan Across the Spider Verse).mp3'
    },
    {
        title: 'Calling-Spider-Man-Across-the-Spider',
        name: 'Metro Boomin',
        addres: '../music/Calling-Spider-Man-Across-the-Spider.mp3'
    },
    {
        title: 'Metro-Boomin-Coi-Leray-Self-Love-Spider-',
        name: 'Metro Boomin',
        addres: '../music/Metro-Boomin-Coi-Leray-Self-Love-Spider.mp3'
    }

];

let indiceCancionActual = 0;

function actualizarInfo () {

    title_song.textContent = canciones[indiceCancionActual].title;
    name_artist.textContent = canciones[indiceCancionActual].name;
    cancion.src = canciones[indiceCancionActual].addres;

    cancion.addEventListener('loadeddata', function(){});

    console.log('Actualiza info');
    
};


btnplay.addEventListener('click', reproducir);

function reproducir() {
    if (cancion.paused) {
        iniciaCancion();
        iconplay.classList.add('bi-pause');
        iconplay.classList.remove('bi-play-fill');
        
    } else {
        pausarcancion();
        iconplay.classList.add('bi-play-fill');
        iconplay.classList.remove('bi-pause');
    }
    
}

function pausarcancion() {
    cancion.pause();
}

function iniciaCancion() {
    cancion.play();
    
    
}

cancion.addEventListener('timeupdate', function(){

    if (!cancion.paused) {
        progreso.value = cancion.currentTime;
    }

});

progreso.addEventListener('input', function(){

    cancion.currentTime = progreso.value;

});

actualizarInfo();


