var soundVolume = 0;

function playAudio(filePath, volumeDB, loop) {
    soundVolume = volumeDB;
    var sound = new Howl({
        src: [filePath],
        volume: Math.pow(10, volumeDB / 20),
        loop: loop
    });

    sound.play();
}

function stopAllAudio() {
    Howler.stop();
}

function IncrementGlobalVolume(volumeChangeDB, fade) {
    var sounds = Howler._howls;

    sounds.forEach(function(sound) {
        var currentVolume = sound.volume();
        var currentDB = 20 * Math.log10(currentVolume);
        var newDB = currentDB + volumeChangeDB;
        var newVolume = Math.pow(10, newDB / 20);
        sound.fade(currentVolume, newVolume, fade);
    });

    soundVolume += volumeChangeDB;
}

document.addEventListener("visibilitychange", function() {
    if (document.hidden) {
        IncrementGlobalVolume(-100, 0);
    } else {
        IncrementGlobalVolume(100, 0);
    }
});