//list of what needs to be added still
//NECESSARY FEATURES
//map loading between maps
//
//
//QUALITY OF LIFE FEATURES
//ability to see at least your last command, if not all of them
//

//--VARIABLE DEFINTIONS--
//screen input and output
const inputField = document.getElementById("input-field");
var textField = document.getElementById("text-field");
var comOutPut = document.getElementById("command-output");

//funny haha
const funnyAudio = new Audio("https://file.garden/apaKbjpWQoJ0C-1X/Oh%20Brother%2C%20this%20guy%20stinks!.mp3")

//url to leave the game
const exitURL = "/sites/eric's site/eric_homepage.html"

//we need a json file for save / loading so here's where that gets formed

const gameState = {
    player: {
        coords: {
            x: 0,
            y: 0,
        },

        inventory: [],
    },
    map: {
        mapName: "void",
        //bug in room system: it apparently IS currently able to somehow go past the room length even though it shouldn't in either pos or neg
        rooms: [
            [
                {hasItem: "", isLocked: false, keyUnlock: "", textField: ""}, //(0,0)
                {hasItem: "", isLocked: false, keyUnlock: "", textField: ""}, //(0,1)
                {hasItem: "", isLocked: false, keyUnlock: "", textField: ""}, //(0,2)
                {hasItem: "", isLocked: false, keyUnlock: "", textField: ""} //(0,3)
            ],
            [
                {hasItem: "", isLocked: false, keyUnlock: "", textField: ""}, //(1,0)
                {hasItem: "", isLocked: false, keyUnlock: "", textField: ""}, //(1,1)
                {hasItem: "", isLocked: false, keyUnlock: "", textField: ""}, //(1,2)
                {hasItem: "", isLocked: false, keyUnlock: "", textField: ""} //(1,3)
            ],
            [
                {hasItem: "", isLocked: false, keyUnlock: "", textField: ""}, //(2,0)
                {hasItem: "", isLocked: false, keyUnlock: "", textField: ""}, //(2,1)
                {hasItem: "", isLocked: false, keyUnlock: "", textField: ""}, //(2,2)
                {hasItem: "", isLocked: false, keyUnlock: "", textField: ""} //(2,3)
            ],
            [
                {hasItem: "", isLocked: false, keyUnlock: "", textField: ""}, //(3,0)
                {hasItem: "", isLocked: false, keyUnlock: "", textField: ""}, //(3,1)
                {hasItem: "", isLocked: false, keyUnlock: "", textField: ""}, //(3,2)
                {hasItem: "", isLocked: false, keyUnlock: "", textField: ""} //(3,3)
            ],
        ]
    }
}

//ROOM DOCUMENTATION || all fields you can add to a room
//hasItem: item name (will be replaced with a more robust item system at some point)
//isLocked: true or false boolean. if a room is locked it cannot be entered. this can be used for both locked areas and inaccessible areas
//keyUnlock: only use w/ isLocked. if the room is locked and there's an item a player would need to get to unlock said area, enter name there.
//textField: descriptor text to show on screen when the player has entered the room. (will eventually be modified to be text on first enter and text on subsequent enters)
//nextMap: the name of the map to be loaded once left this room out of the current map.
//previousMap: the name of the map loaded before the one the player is currently in.

const initialMaps = {
    void: [
        [
            {hasItem: "note", isLocked: false, keyUnlock: "", textField: "You've woken from a deep sleep. There's nothing to see around you for what seems like forever, or you at least assume that to be the case. It's too dark. You are standing on solid ground. Someone left a <span class='yellow'>note</span> near where you woke up.<br><br>What do you want to do?"},
            {hasItem: "", isLocked: false, keyUnlock: "", textField: "It's still too dark. You hope you're going the right way."},
            {hasItem: "", isLocked: false, keyUnlock: "", textField: "It's still too dark. You hope you're going the right way."},
            {hasItem: "", isLocked: false, keyUnlock: "", textField: "It's still too dark. You hope you're going the right way."},
        ],
        [
            {hasItem: "", isLocked: false, keyUnlock: "", textField: "It's still too dark. You hope you're going the right way."},
            {hasItem: "", isLocked: false, keyUnlock: "", textField: "It's still too dark. You hope you're going the right way."},
            {hasItem: "", isLocked: false, keyUnlock: "", textField: "It's still too dark. You hope you're going the right way."},
            {hasItem: "", isLocked: false, keyUnlock: "", textField: "It's still too dark. You hope you're going the right way."},
        ],
        [
            {hasItem: "", isLocked: false, keyUnlock: "", textField: "It's still too dark. You hope you're going the right way."},
            {hasItem: "", isLocked: false, keyUnlock: "", textField: "It's still too dark. You hope you're going the right way."},
            {hasItem: "", isLocked: false, keyUnlock: "", textField: "It's still too dark. You hope you're going the right way."},
            {hasItem: "", isLocked: false, keyUnlock: "", textField: "It's still too dark. You hope you're going the right way."},
        ],
        [
            {hasItem: "", isLocked: false, keyUnlock: "", textField: "It's still too dark, but now the air in front of you is moving incredibly fast. You wonder that means.", nextMap: "barrier"},
            {hasItem: "", isLocked: false, keyUnlock: "", textField: "It's still too dark. You hope you're going the right way."},
            {hasItem: "", isLocked: false, keyUnlock: "", textField: "It's still too dark. You hope you're going the right way."},
            {hasItem: "", isLocked: false, keyUnlock: "", textField: "It's still too dark. You hope you're going the right way."},
        ],
    ],
    barrier: [
        [
            {hasItem: "", isLocked: false, keyUnlock: "", textField: "Placeholder text."},
        ],
    ],
    ericHome: [

    ]
}

document.addEventListener("DOMContentLoaded", (event) => {
    mapOnLoad();
})

function mapOnLoad() {
    //add a check so if map has already been loaded, do nothing
    //add functionality for going between maps and telling where to load the next map
    switch (gameState.map.mapName) {
        case "void":
            gameState.map.rooms = initialMaps.void;
        break;
    }
}

function mapLoad() {
    if(gameState.map.mapName) {
        if (gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y].nextMap) {
            gameState.map.mapName = gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y].nextMap;
            switch (gameState.map.mapName) {
            case "void":
                gameState.map.rooms = initialMaps.void;
            break;

            case "barrier":
                gameState.map.rooms = initialMaps.barrier;
            break;

            case "ericHome":
                gameState.map.rooms = initialMaps.ericHome;
            break
            }
        }
    }
}

//list of all items in game

//ITEM DOCUMENTATION || all fields an item can hold
//canBeTaken: true or false boolean. if set to false, item can not be picked up by the player
//canBeOpened: true or false boolean. if set to false, it cannot be opened.
//useOnce: true or false boolean. if set to true, the item will disappear after first use
//lookInvText: descriptor text for items that are in the player's inventory
//lookOutText: descriptor text for items that are in the world and can be interacted with
//useText: descriptor text for when an item is used by the player.
var items = {
        note: {
            canBeTaken: true,
            canBeOpened: false,
            useOnce: false,
            lookInvText: "It says it was written to Eric by Eric. Who's Eric?",
            lookOutText: "It's got something written on it. Maybe if you picked it up, you could see it better.",
            useText: "The note reads: 'If you forget again how to get home, use this.<br>North, East, East, North, West, North, East, East, South, South, South, East",
        },
}

//determines if its an array (more than one command doing the same thing) or a single / multi-word command
function isCommand(commands) {
    if (Array.isArray(commands)) {
        if (commands.filter((elem) => inputField.value.startsWith(elem))) {
            return commands.filter((elem) => inputField.value.startsWith(elem))[0];
        }
    } else {
        if (inputField.value.startsWith(commands)) {
            return commands;
        }
    }
    return null;
}

//slices the command away so we can return any items called with the command
function sliceTime(commands) {
    const command = isCommand(commands);
    //console.log(inputField.value.slice(command.length + 1))
    return inputField.value.slice(command.length + 1);
}

//--COMMANDS--
//COMMAND DOCUMENTATION
//to add a command, create a new case statement
//PLEASE NOTE THAT ALL COMMANDS HAVE TO BE IN " " BECAUSE THEY'RE STRING VALUES. THIS WILL NOT WORK OTHERWISE.
//then make sure it's set as !!isCommand("command goes here") (not not the result. the function isCommand returns null if result is false and the string if true.)
//if you want to use different words for one command, same param of !!isCommand() but you'll make it an array.
//so for example: !!isCommand(["arrayItem1", "arrayItem2"])
//
//if you want text on the screen to change, use textField.innerHTML
//if you want a response from a command, use comOutPut.innerHTML
//always make sure to put inputField.value = ""; at the end of your case statement, otherwise it won't clear the command line

//has the user pressed the enter key
document.body.addEventListener("keydown", (event) => {
    if(event.key == "Enter") {
        switch (true) {
            //--MOVEMENT COMMANDS--
            //up
            case !!isCommand(["go up", "go north", "up", "north"]):
                if (gameState.player.coords.y != gameState.map.rooms.length - 1) {
                    gameState.player.coords.y += 1;
                    mapLoad();
                    textField.innerHTML = gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y].textField;
                    inputField.value = "";
                } else {
                    console.log("stop up")
                    comOutPut.innerHTML = "There is nowhere to go."
                    inputField.value = "";
                }
            break;

            //down
            case !!isCommand(["go down", "go south", "down", "south"]):
                if (gameState.player.coords.y != 0) {
                    gameState.player.coords.y -= 1;
                    mapLoad();
                    textField.innerHTML = gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y].textField;
                    inputField.value = "";
                } else {
                    console.log("stop down")
                    comOutPut.innerHTML = "There is nowhere to go."
                    inputField.value = "";
                }
            break;
            //left
            case !!isCommand(["go left", "go east", "left", "east"]):
                if (gameState.player.coords.x != gameState.map.rooms.length - 1) {
                    gameState.player.coords.x += 1;
                    mapLoad();
                    textField.innerHTML = gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y].textField;
                    inputField.value = "";
                } else {
                    console.log("stop left")
                    comOutPut.innerHTML = "There is nowhere to go."
                    inputField.value = "";
                }
            break;

            //right
            case !!isCommand(["go right", "go west", "right", "west"]):
                if (gameState.player.coords.x != 0) {
                    gameState.player.coords.x -= 1;
                    mapLoad();
                    textField.innerHTML = gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y].textField;
                    inputField.value = "";
                } else {
                    console.log("stop right")
                    comOutPut.innerHTML = "There is nowhere to go."
                    inputField.value = "";
                }
            break;

            //--PLAYER COMMANDS--
            //take items
            case !!isCommand("take"):
                //first check: have you already picked up this item?
                if (gameState.player.inventory.indexOf(gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y].hasItem)) {
                    //second check: is BOTH the item included in the command a real item AND is it in this room
                    if (Object.keys(items).includes(sliceTime(isCommand("take"))) && gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y].hasItem == sliceTime(isCommand("take"))) {
                        //third check: can it be picked up / taken
                        if (items[sliceTime(isCommand("take"))].canBeTaken == true) {
                            //if we've managed to make it past all checks, take item
                            comOutPut.innerHTML = "Taken."
                            inputField.value = "";

                            //push to inventory
                            gameState.player.inventory.push(gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y].hasItem);
                            console.log(gameState.player.inventory[0]);
                            gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y].hasItem = "";
                            break;
                        //if it cannot be taken
                        } else {
                            comOutPut.innerHTML = "You cannot take this."
                            inputField.value = "";
                            break;
                        }
                    } else {
                        //if the item in the command either doesn't exist or isn't in this room
                        comOutPut.innerHTML = "Take what?"
                        inputField.value = "";
                        break;
                    }
                } else {
                    //if you already have the item
                    comOutPut.innerHTML = "You already have this item."
                    inputField.value = "";
                    break;
                }
            break;

            //inventory
            case !!isCommand(["inventory", "inv"]):
                if (gameState.player.inventory.length != 0) {
                    comOutPut.innerHTML = gameState.player.inventory.toString();
                    inputField.value = "";
                    break;
                } else {
                    comOutPut.innerHTML = "You currently have nothing."
                    inputField.value = "";
                    break;
                }
            break;

            //look at
            case !!isCommand("look at"):
                if (Object.keys(items).includes(sliceTime(isCommand("look at"))) && gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y].hasItem == sliceTime(isCommand("look at"))) {
                    comOutPut.innerHTML = items[sliceTime(isCommand("look at"))].lookOutText;
                    inputField.value = "";
                    break;
                } else if (Object.keys(items).includes(sliceTime(isCommand("look at"))) && gameState.player.inventory.indexOf(gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y].hasItem)) {
                    comOutPut.innerHTML = items[sliceTime(isCommand("look at"))].lookInvText;
                    inputField.value = "";
                    break;
                } else {
                    comOutPut.innerHTML = "Look at what?"
                    inputField.value - "";
                    break;
                }
            
            //talk to
            case !!isCommand("talk to"):
                comOutPut.innerHTML = "You better find someone else cause I'm not talking to you."
                inputField.value = "";
            break;

            //use
            case !!isCommand("use"):
                if (gameState.player.inventory.length > 0) {
                    if (gameState.player.inventory.indexOf(sliceTime(isCommand("use"))))
                    comOutPut.innerHTML = items[sliceTime(isCommand("use"))].useText;
                    inputField.value = ""
                    break;
                } else {
                    comOutPut.innerHTML = "Use what?";
                    inputField.value = "";
                    break;
                }
            break;

            //open
            case !!isCommand("open"):
                comOutPut.innerHTML = "Open what?";
                inputField.value = "";
            break;
            
            //--SAVE AND LOAD--
            case !!isCommand("save"):
                comOutPut.innerHTML = "Saving the game. Do not close out of this window."
                save(gameState, "save");
                inputField.value = "";
            break;

            case !!isCommand("load"):
                comOutPut.innerHTML = "dev response | loading will be implemented soon.";
                inputField.value = "";
            break;

            //--HELP COMMANDS--
            case !!isCommand("help"):
                comOutPut.innerHTML = "I would but I'm honestly pretty busy. Ask someone else."
                inputField.value = "";
            break;

            case !!isCommand("exit"):
                document.location.href = exitURL;
            break;

            //--STUPID COMMANDS--
            case !!isCommand(["here to start", "here to start."]):
                comOutPut.innerHTML = "Oh brother. We've got ourselves a real comedian over here."
                funnyAudio.play();
                inputField.value = "";
            break;

            case !!isCommand("shut up"):
                comOutPut.innerHTML = "If you keep up that attitude, I'm going to stop the game."
                inputField.value = "";
            break;

            //if it is not a valid command
            default: 
                comOutPut.innerHTML = "That is not a valid command."
                inputField.value = "";
            break;
        }
    }
})

//save and load functions

function save(obj, filename) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], {
        type: 'application/json',
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.json`;
    a.click();
    URL.revokeObjectURL(url);
};

function load() {

}