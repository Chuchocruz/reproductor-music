

const title_song = document.querySelector('.reproductor-m h1');

console.log("Titulo: ", title_song);

const name_artist = document.querySelector('.reproductor-m p');

const progreso = document.getElementById('progreso');

const cancion = document.getElementById('song');

const iconplay = document.getElementById('play_pausa');
const btnplay = document.querySelector('.controles button.btn-pausaplay');


const btnback = document.querySelector('.controles button.btn-atras');
const btnnext = document.querySelector('.controles button.bt-siguiente');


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
    iniciaCancion();
    
}

function iniciaCancion() {
    cancion.play();
}

actualizarInfo();


