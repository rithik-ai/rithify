console.log("Welcome to Rithify");

// Initialize the variables
let songIndex = 0;
let audioElement = new Audio('https://res.cloudinary.com/dx4bqdyun/video/upload/v1778467550/Pavazha_Malli_KoshalWorld.Com_pzaiz0.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let volumeBar = document.getElementById('volumeBar');
let currentTimeDisplay = document.getElementById('currentTime');
let totalDurationDisplay = document.getElementById('totalDuration');
let playPavazhaMalli = document.getElementById('play-pavazha-malli');

// Handle play/pause click from master play button
masterPlay.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();
        masterPlay.innerHTML = '<i class="fas fa-pause"></i>';
        // Add active state styling or animations if needed
    } else {
        audioElement.pause();
        masterPlay.innerHTML = '<i class="fas fa-play"></i>';
    }
});

// Handle play from the specific card
playPavazhaMalli.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();
        masterPlay.innerHTML = '<i class="fas fa-pause"></i>';
        playPavazhaMalli.querySelector('.play-btn-small').innerHTML = '<i class="fas fa-pause"></i>';
    } else {
        audioElement.pause();
        masterPlay.innerHTML = '<i class="fas fa-play"></i>';
        playPavazhaMalli.querySelector('.play-btn-small').innerHTML = '<i class="fas fa-play"></i>';
    }
});

// Format time in minutes and seconds
const formatTime = (time) => {
    let min = Math.floor(time / 60);
    if (min < 10) min = min;
    let sec = Math.floor(time % 60);
    if (sec < 10) sec = "0" + sec;
    return `${min}:${sec}`;
};

// Listen to audio events
audioElement.addEventListener('timeupdate', () => { 
    // Update progress bar
    if (!isNaN(audioElement.duration)) {
        let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100); 
        myProgressBar.value = progress;
        
        // Update track color before thumb
        myProgressBar.style.background = `linear-gradient(to right, #1ed760 0%, #1ed760 ${progress}%, #535353 ${progress}%, #535353 100%)`;

        // Update time display
        currentTimeDisplay.innerText = formatTime(audioElement.currentTime);
    }
});

// Once metadata is loaded, show total duration
audioElement.addEventListener('loadedmetadata', () => {
    totalDurationDisplay.innerText = formatTime(audioElement.duration);
});

// Seek in the song when progress bar changes
myProgressBar.addEventListener('input', () => {
    audioElement.currentTime = (myProgressBar.value * audioElement.duration) / 100;
    
    let progress = myProgressBar.value;
    myProgressBar.style.background = `linear-gradient(to right, #1ed760 0%, #1ed760 ${progress}%, #535353 ${progress}%, #535353 100%)`;
});

// Handle volume control
volumeBar.addEventListener('input', () => {
    audioElement.volume = volumeBar.value / 100;
    
    let volProgress = volumeBar.value;
    volumeBar.style.background = `linear-gradient(to right, #1ed760 0%, #1ed760 ${volProgress}%, #535353 ${volProgress}%, #535353 100%)`;
});

// Initial volume bar color setup
let initialVol = volumeBar.value;
volumeBar.style.background = `linear-gradient(to right, #1ed760 0%, #1ed760 ${initialVol}%, #535353 ${initialVol}%, #535353 100%)`;

// Allow spacebar to play/pause when no input is focused
document.addEventListener('keydown', (e) => {
    if(e.code === 'Space' && e.target.tagName !== 'INPUT') {
        e.preventDefault(); // prevent scrolling
        masterPlay.click();
    }
});
