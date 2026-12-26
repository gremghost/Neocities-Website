//array for timer setup
const speakerArray = [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var index = 0;

var testSound = 'https://file.garden/apaKbjpWQoJ0C-1X/announncement.flac';
var snd = new Audio('');

//object for all the lines
const speakerLines = [
    {
        speakerDialogue: "",
        hasBeenPlayed: false,
    }
]

document.addEventListener("DOMContentLoaded", () => {

    window.setInterval(
        function() {
            if (speakerArray[index] == 1) {
                if (snd.canPlayType('audio/flac')) {
                    snd = new Audio(testSound);
                }
                snd.play();
                console.log(index)
            } else {
                console.log("Nothing is playing.");
                console.log(index)
            }
            index++;

            if (index > speakerArray.length) {
                index = 0;
            }
        },
        6000
    );
})