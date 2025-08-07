const categories = document.querySelectorAll('.spotify-category-btn');
const songCategories = document.querySelectorAll('.spotify-songCategory');

const songs = [ { name: "Channa Mereya - Ae Dil Hai Mushkil", filePath: "songs/chaana_mereya.mp3", cover: "covers/chaana_mereya.jpg", category: "sad" },
    { name: "Tera Ban Jaunga - Kabir Singh", filePath: "songs/tera_ban_jaunga.mp3", cover: "covers/tera_ban_jaunga.jpg", category: "sad" },
    { name: "Agar Tum Saath Ho - Tamasha ", filePath: "songs/agar_tum_sath_ho.mp3", cover: "covers/agar_tum_sath_ho.jpg", category: "sad",  },
    { name: "Jeene Laga Hoon - Ramaiya Vastavaiya", filePath: "songs/jeene_laga_hu.mp3", cover: "covers/jeene_laga_hu.jpg", category: "sad" },
    { name: "Bhula Dena - Salam-e-Ishq ", filePath: "songs/bhula_dena.mp3", cover: "covers/bhula_dena.jpg", category: "sad" },

    { name: "Tum Hi Ho - Aashiqui 2", filePath: "songs/tum_hi_ho.mp3", cover: "covers/tum_hi_ho.jpg", category: "love" },
    { name: "Tera Hone Laga Hoon - Ajab Prem Ki Ghazab Kahani", filePath: "songs/tera_hone_lagaa_hoon.mp3", cover: "covers/tera_hone_laga_hoon.jpg", category: "love" },
    { name: "Pee Loon - Once Upon A Time in Mumbai", filePath: "songs/pee_loon.mp3", cover: "covers/pee_loon.jpg", category: "love" },
    { name: "Raabta - Agent Vinod", filePath: "songs/rabtaa.mp3", cover: "covers/rabtaa.jpg", category: "love" },
    { name: "Tera Fitoor - Genius", filePath: "songs/tera_fitoor.mp3", cover: "covers/tera_fitoor.jpg", category: "love" },
];

// Initialize variables
let currentSongIndex = 0;
const audio = new Audio(songs[currentSongIndex].filePath);
const masterPlay = document.getElementById('masterPlay');
const previous = document.getElementById('previous');
const next = document.getElementById('next');
const masterSongName = document.getElementById('masterSongName');
const gif = document.getElementById('gif');
const progressBar = document.getElementById('spotify-myProgressBar');

// Function to play a song
const playSong = (index) => {
    currentSongIndex = index;
    audio.src = songs[currentSongIndex].filePath;
    masterSongName.textContent = songs[currentSongIndex].name;
    audio.play();
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
    gif.style.opacity = 1;

    // Reset event handlers
    audio.ontimeupdate = () => {
        const progress = (audio.currentTime / audio.duration) * 100;
        progressBar.value = progress;
    };

    audio.onended = () => {
        playNextSong(); // Automatically play the next song when the current one ends
    };
};

// Toggle play/pause for the current song
const togglePlay = () => {
    if (audio.paused || audio.currentTime === 0) {
        playSong(currentSongIndex);
    } else {
        audio.pause();
        masterPlay.classList.add('fa-play-circle');
        masterPlay.classList.remove('fa-pause-circle');
        gif.style.opacity = 0;
    }
};

// Play the next song
const playNextSong = () => {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    playSong(currentSongIndex);
};

// Play the previous song
const playPreviousSong = () => {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    playSong(currentSongIndex);
};

// Populate songs for each category
const populateSongs = () => {
    const songCategoryElements = document.querySelectorAll('.spotify-songCategory');
    songCategoryElements.forEach((categoryDiv) => {
        const category = categoryDiv.getAttribute('data-category');
        categoryDiv.innerHTML = ""; // Clear existing content

        const songsToDisplay = category === "all" ? songs : songs.filter(song => song.category === category);
        songsToDisplay.forEach((song, index) => {
            const songItem = document.createElement('div');
            songItem.classList.add('spotify-songItem');
            songItem.dataset.index = index;

            songItem.innerHTML = `
                <img src="${song.cover}" alt="${song.name}">
                <span class="songName">${song.name}</span>
                <span class="songlistplay"><i class="far songItemPlay fa-play-circle"></i></span>
            `;

            songItem.querySelector('.songItemPlay').addEventListener('click', () => playSong(index));
            categoryDiv.appendChild(songItem);
        });
    });
};

// Category button functionality
const categoryButtons = document.querySelectorAll('.spotify-category-btn');
const songCategoryElements = document.querySelectorAll('.spotify-songCategory');

categoryButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-category');
        categoryButtons.forEach(button => button.classList.remove('active'));
        btn.classList.add('active');

        songCategoryElements.forEach((categoryDiv) => {
            const categoryDivCategory = categoryDiv.getAttribute('data-category');
            categoryDiv.style.display = (category === 'all' || categoryDivCategory === category) ? 'block' : 'none';
        });
    });
});

// Event listeners
masterPlay.addEventListener('click', togglePlay);
next.addEventListener('click', playNextSong);
previous.addEventListener('click', playPreviousSong);

// Progress bar functionality
progressBar.addEventListener('input', () => {
    const seekTime = (progressBar.value / 100) * audio.duration;
    audio.currentTime = seekTime;
});

// Initialize songs and categories
populateSongs();
categoryButtons[1].click(); // Ensure "All Songs" is selected by default
