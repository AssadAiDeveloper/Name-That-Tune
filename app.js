const songs = [
    { hint: "🧊 🧊 👶", answer: "ice ice baby" },
    { hint: "🚀 👨", answer: "rocket man" },
    { hint: "💃 👑", answer: "dancing queen" },
    { hint: "🦁 👑", answer: "circle of life" }
];

let currentIdx = 0;
let score = 0;

const audioPlayer = document.getElementById('audio-player');
const musicStatus = document.getElementById('music-status');

async function loadMusicPreview(songName) {
    musicStatus.innerText = "🎵 Loading Audio...";
    try {
        const response = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(songName)}&limit=1&entity=musicTrack`);
        const data = await response.json();
        
        if (data.results.length > 0) {
            audioPlayer.src = data.results[0].previewUrl;
            audioPlayer.play();
            musicStatus.innerText = "🔊 Playing Preview";
        } else {
            musicStatus.innerText = "🔇 Preview Unavailable";
        }
    } catch (error) {
        musicStatus.innerText = "⚠️ Music Error";
    }
}

function updateDisplay() {
    document.getElementById('hint-display').innerText = songs[currentIdx].hint;
    document.getElementById('score').innerText = score;
    document.getElementById('guess-input').value = "";
    document.getElementById('feedback').innerText = "";
    
    // Stop previous music and load new one
    audioPlayer.pause();
    loadMusicPreview(songs[currentIdx].answer);
}

function checkGuess() {
    const input = document.getElementById('guess-input');
    const userGuess = input.value.toLowerCase().trim();

    if (userGuess === songs[currentIdx].answer) {
        score += 10;
        document.getElementById('feedback').innerText = "✨ YES! ✨";
        document.getElementById('feedback').className = "mt-6 h-6 text-sm font-bold text-cyan-400 uppercase tracking-widest";
        setTimeout(nextSong, 2000);
    } else {
        document.getElementById('feedback').innerText = "❌ WRONG VIBE";
        document.getElementById('feedback').className = "mt-6 h-6 text-sm font-bold text-fuchsia-500 uppercase tracking-widest";
    }
}

function nextSong() {
    currentIdx++;
    if (currentIdx >= songs.length) {
        alert("CONGRATS! FINAL SCORE: " + score);
        currentIdx = 0;
        score = 0;
    }
    updateDisplay();
}

function skipSong() {
    score = Math.max(0, score - 5);
    nextSong();
}

// Enter Key Listener
document.getElementById('guess-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') checkGuess();
});

// Windows browsers require a user click to start music for the first time
window.onclick = () => {
    if (audioPlayer.paused && currentIdx === 0) {
        updateDisplay();
    }
};