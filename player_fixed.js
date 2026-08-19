// Tracks array
const tracks = [
    {
        title: "All-American Bitch",
        artist: "Olivia Rodrigo",
        src: "playlist/all-americanbitch.mp3",
        art: "photo3/Olivia_Rodrigo_-_Guts.png"
    },
    {
        title: "Calling U Back",
        artist: "The Marías - CINEMA",
        src: "playlist/Calling U Back.mp3",
        art: "photo/CINEMA.jpeg"
    },
    {
        title: "Hush",
        artist: "The Marías - CINEMA",
        src: "playlist/Hush.mp3",
        art: "photo/CINEMA.jpeg"
    },
    {
        title: "All I Really Want Is You",
        artist: "The Marías - CINEMA",
        src: "playlist/All I Really Want Is You.mp3",
        art: "photo/CINEMA.jpeg"
    },
    {
        title: "Hable con Ella",
        artist: "The Marías - CINEMA",
        src: "playlist/Hable con Ella.mp3",
        art: "photo/CINEMA.jpeg"
    },
    {
        title: "Little by Little",
        artist: "The Marías - CINEMA",
        src: "playlist/Little by Little.mp3",
        art: "photo/CINEMA.jpeg"
    },
    {
        title: "Heavy",
        artist: "The Marías - CINEMA",
        src: "playlist/Heavy.mp3",
        art: "photo/CINEMA.jpeg"
    },
    {
        title: "Un Millión",
        artist: "The Marías - CINEMA",
        src: "playlist/Un Millón.mp3",
        art: "photo/CINEMA.jpeg"
    },
    {
        title: "Spin Me Around",
        artist: "The Marías - CINEMA",
        src: "playlist/Spin Me Around.mp3",
        art: "photo/CINEMA.jpeg"
    },
    {
        title: "The Mice Inside This Room",
        artist: "The Marías - CINEMA",
        src: "playlist/The Mice Inside This Room.mp3",
        art: "photo/CINEMA.jpeg"
    },
    {
        title: "To Say Hello",
        artist: "The Marías - CINEMA",
        src: "playlist/To Say Hello.mp3",
        art: "photo/CINEMA.jpeg"
    },
    {
        title: "Fog as a Bullet",
        artist: "The Marías - CINEMA",
        src: "playlist/Fog as a Bullet.mp3",
        art: "photo/CINEMA.jpeg"
    },
    {
        title: "Talk to Her",
        artist: "The Marías - CINEMA",
        src: "playlist/Talk to Her.mp3",
        art: "photo/CINEMA.jpeg"
    }
];

let currentTrackIndex = 0;

// Get elements - with null checks
const song = document.getElementById("song");
const progress = document.getElementById("progress");
const ctrlIcon = document.getElementById("ctrlIcon");
const songTitle = document.getElementById("song-title");
const songArtist = document.getElementById("song-artist");
const songImage = document.getElementById("song-image");
const prevTrackBtn = document.getElementById("prevTrackBtn");
const nextTrackBtn = document.getElementById("nextTrackBtn");

// Load a specific track
function loadTrack(index) {
    if (index < 0 || index >= tracks.length) return;
    currentTrackIndex = index;
    const track = tracks[index];
    
    if (song) song.src = track.src;
    if (songTitle) songTitle.textContent = track.title;
    if (songArtist) songArtist.textContent = track.artist;
    if (songImage) songImage.src = track.art;
}

// Navigate to next track
function nextTrack() {
    currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
    loadTrack(currentTrackIndex);
    if (song) song.play();
}

// Navigate to previous track
function prevTrack() {
    currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
    loadTrack(currentTrackIndex);
    if (song) song.play();
}

// Play/Pause toggle
function playPause() {
    if (!song) return;
    if (song.paused) {
        song.play();
    } else {
        song.pause();
    }
}

// Event listeners - only attach if elements exist
if (prevTrackBtn) {
    prevTrackBtn.addEventListener("click", prevTrack);
}

if (nextTrackBtn) {
    nextTrackBtn.addEventListener("click", nextTrack);
}

if (song) {
    // Update progress bar
    song.addEventListener("timeupdate", () => {
        if (progress) progress.value = song.currentTime;
    });

    // Set max duration when loaded
    song.addEventListener("loadedmetadata", () => {
        if (progress) progress.max = song.duration;
    });

    // Handle errors
    song.addEventListener("error", () => {
        console.error("Error loading audio:", song.src);
    });
}

// Progress bar scrubbing
if (progress) {
    progress.addEventListener("input", () => {
        if (song) song.currentTime = progress.value;
    });
}

// Initialize - load first track
loadTrack(0);
