// Tracks array
const tracks = [
    {
        title: "All-American Bitch",
        artist: "Olivia Rodrigo",
        src: "playlist/all-americanbitch.mp3",
        art: "photo3/Olivia_Rodrigo_-_Guts.png"
    },
    {
        title: "Vampire",
        artist: "Olivia Rodrigo",
        src: "playlist/vampire.mp3",
        art: "photo3/Olivia_Rodrigo_-_Guts.png"
    },
    {
        title: "Can't Catch Me Now",
        artist: "Olivia Rodrigo",
        src: "playlist/catch-me-now.mp3",
        art: "photo3/Olivia_Rodrigo_-_Can't_Catch_Me_Now.png"
    },
    {
        title: "California",
        artist: "Beabadoobee",
        src: "playlist/California.mp3",
        art: "photo3/thtm.jpeg"
    },
    {
        title: "Ever Seen",
        artist: "Beabadoobee",
        src: "playlist/Ever-seen.mp3",
        art: "photo3/thtm.jpeg"
    },
    {
        title: "Beaches",
        artist: "Beabadoobee",
        src: "playlist/Beaches.mp3",
        art: "photo3/thtm.jpeg"
    },
    {
        title: "Sun Has Set",
        artist: "Beabadoobee",
        src: "playlist/Sun-has-set.mp3",
        art: "photo3/pylonbeabadoobee.jpeg"
    },
    {
        title: "M.I.A",
        artist: "KATSEYE",
        src: "playlist/M.I.A KATSEYE.mp3",
        art: "photo3/beautiful chaos.jpeg"
    },
    {
        title: "Lovesick",
        artist: "Laufey",
        src: "playlist/Lovesick.mp3",
        art: "photo3/Laufey-Bewitched_-The-Goddess-Edition-_CD_-243304293.jpg.webp"
    },
    {
        title: "Goddess",
        artist: "Laufey",
        src: "playlist/Goddess.mp3",
        art: "photo3/Laufey-Bewitched_-The-Goddess-Edition-_CD_-243304293.jpg.webp"
    }
];

let currentTrackIndex = 0;

// Get elements - with null checks
const song = document.getElementById("song");
const progress = document.getElementById("progress");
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
