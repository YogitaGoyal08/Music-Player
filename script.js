const songs = [
    { name: "Song 1", file: "songs/song1.mp3" },
    { name: "Song 2", file: "songs/song2.mp3" },
    { name: "Song 3", file: "songs/song3.mp3" },
    { name: "Song 4", file: "songs/song4.mp3" },
    { name: "Song 5", file: "songs/song5.mp3" },
    { name: "Song 6", file: "songs/song6.mp3" }
];

let currentSong = 0;
const audio = document.getElementById("audio");
const playlist = document.getElementById("playlist");


function loadPlaylist() {
    playlist.innerHTML = "";
    songs.forEach((song, index) => {
        const li = document.createElement("li");
        li.textContent = song.name;
        li.onclick = () => loadSong(index);
        playlist.appendChild(li);
    });
}


function loadSong(index) {
    currentSong = index;
    audio.src = songs[index].file;
    audio.play();
}


function playSong() {
    audio.play();
}

function pauseSong() {
    audio.pause();
}

function nextSong() {
    currentSong = (currentSong + 1) % songs.length;
    loadSong(currentSong);
}

function prevSong() {
    currentSong = (currentSong - 1 + songs.length) % songs.length;
    loadSong(currentSong);
}


document.getElementById("search").addEventListener("input", function () {
    const value = this.value.toLowerCase();
    const items = playlist.getElementsByTagName("li");

    for (let i = 0; i < items.length; i++) {
        items[i].style.display =
            items[i].textContent.toLowerCase().includes(value)
                ? ""
                : "none";
    }
});

loadPlaylist();