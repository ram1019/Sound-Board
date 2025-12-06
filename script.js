const soundButtons = document.querySelectorAll('.sound-button');
const volumeSlider = document.getElementById('volume');
const muteButton = document.getElementById('mute-button');

let isMuted = false;
let currentVolume = volumeSlider.value;

const audioMap = {
    dog: new Audio('dog-barking-406629.mp3'),
    clap: new Audio('mixkit-one-man-clapping-482.mp3'),
    pop: new Audio('mixkit-long-pop-2358.mp3'),
    laugh: new Audio('grimmjow_laugh.mp3'),
    cry: new Audio('man-crying-3-184689.mp3'),
    transformer: new Audio('transforming-sound-from-the-transformers.mp3')
};

Object.values(audioMap).forEach(audio => {
    audio.volume = currentVolume;
});

soundButtons.forEach(button => {
    button.addEventListener('click', () => {
        const soundName = button.getAttribute('data-sound');
        const audio = audioMap[soundName];

        if (audio && !isMuted) {
            audio.currentTime = 0;
            audio.play();
        }
    });
});

volumeSlider.addEventListener('input', (event) => {
    currentVolume = parseFloat(event.target.value);
    Object.values(audioMap).forEach(audio => {
        audio.volume = currentVolume;
    });

    if (isMuted) {
        isMuted = false;
        muteButton.textContent = '🔇 Mute';
        muteButton.classList.remove('muted');
    }
});

muteButton.addEventListener('click', () => {
    isMuted = !isMuted;

    if (isMuted) {
        Object.values(audioMap).forEach(audio => {
            audio.volume = 0;
        });
        muteButton.textContent = '🔊 Unmute';
        muteButton.classList.add('muted');
    } else {
        Object.values(audioMap).forEach(audio => {
            audio.volume = currentVolume;
        });
        muteButton.textContent = '🔇 Mute';
        muteButton.classList.remove('muted');
    }
});
