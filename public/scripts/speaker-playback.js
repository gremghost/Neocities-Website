//what i want this to do
//
//1. choose a message
//2. choose how long to loop said message for
//3. change message
//4. profit
//
//this is all gonna be at random, hopefully

const marqueeLines = [
    {
        text: "gremghost incorporated is not an organ delivery service.", 
        duration: 4,
    },
    {
        text: "Reminder: we do not accept organs as payment, nor will any representative of the company exchange money for organs.", 
        duration: 2,
    },
    {
        text: "Please stop bringing in organs you 'acquired legally'. We have the camera footage to prove otherwise.",
        duration: 3,
    },
    {
        text: "We will be taking the appropriate measures against the next person to come in here with a box soaked with blood.",
        duration: 4,
    },
    {
        text: "Eric, grog has escaped containment again. Response required.",
        duration: 2,
    },
    {
        text: "Eric, grog is ripping Earth apart in two. Response required.",
        duration: 2,
    },
    {
        text: "Eric, the human race has gone extinct again. Response required.",
        duration: 2,
    },
    {
        text: "Eric, The Council is on line 1.",
        duration: 2,
    }, 
    {
        text: "Eric, The Council left a note. You're being forced out. Response required.",
        duration: 2,
    },
    {
        text: "Eric, the multiverse is destabilizing. People are starting to notice. Response required.",
        duration: 2,
    },
    {
        text: "If anyone is looking for a quick $20, we need someone to head to the Blood Moon. Easiest $20 you'll ever make in your life. Just don't put any part of your body in the blood.",
        duration: 6,
    },
    {
        text: "To all personnel: A doppleganger of myself is loose on the premises.",
        duration: 3,
    },
    {
        text: "Update on the doppleganger situation: I wanted to make it easier for everyone so I stabbed my left eye out. Should make distinction easier.",
        duration: 3,
    },
    {
        text: "Update on the doppleganger situation: does anyone here know how to reattach an eye?",
        duration: 1,
    },
    {
        text: "We've figured out a way to bring fruits and vegetables to life. The good news is you can get to know what you eat. The bad news is VeggieTales was wrong.",
    },
    {
        text: "Alright, an update. So far they've killed ten employees and sang praise to Satan. They also know how to use and operate a gun. Do what you must to survive.",
    },
    {
        text: "The elevator will be down for maintenance for the next 15 years.",
        duration: 10,
    }
]

document.addEventListener("DOMContentLoaded", () => {
    marqueeText();
})

function marqueeText() {
    var marqueeItems = document.getElementsByClassName("marquee-items")
    var marqueeTextField = document.getElementsByClassName("text-but-marquee")[0];
    var marqueeTextField2 = document.getElementsByClassName("text-but-marquee")[1]
    var randomNumber = Math.floor(Math.random() * (15 - 0) + 0) //roll random number
    console.log("rng = ", randomNumber)

    var marqueeDuration = marqueeLines[randomNumber].duration;
    marqueeItems.style.animationIterationCount = marqueeDuration;

    marqueeTextField.innerHTML = marqueeLines[randomNumber].text;
    marqueeTextField2.innerHTML = marqueeLines[randomNumber].text;

    marqueeItems.addEventListener("animationend", () => {
        randomNumber = Math.floor(Math.random() * (15 - 0) + 0) //roll random number
        marqueeTextField.innerHTML = marqueeLines[randomNumber].text;
        marqueeTextField2.innerHTML = marqueeLines[randomNumber].text;
        var marqueeDuration = marqueeLines[randomNumber].duration;
        marqueeItems.style.animationIterationCount = marqueeDuration;
    });
}