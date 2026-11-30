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

var gameState = {
    player: {
        coords: {
            x: 0,
            y: 0,
        },

        inventory: [],
    },
    map: {
        mapName: "void",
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
    //nextMap: an object for transferring to the next map. | PLEASE NOTE THE FORMATTING: nextMap: {identifier: " ", identifier: " ", etc.}
        //current identifiers: 
        //NAME - name of the next map in the game
        //DIRECTION - direction of the map / the player has to go to enter the transfer room
        //COORDINATES - x and y of the room you will be transferring to. | NOTE: gets put in as x: 0, y: 0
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
            {hasItem: "", isLocked: false, keyUnlock: "", textField: "It's still too dark, but now the air in front of you is moving incredibly fast. You wonder that means.", nextMap: {name: "barrier", direction: "left", x: 0, y: 0}},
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

const mapNames = ["void", "barrier", "ericHome", "ericLab", "multiHub", "council"]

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

//the end goal of this function is to transfer to the next map, if all checks have been met / cleared
function mapLoad(direction) {
    const moveDelta = {
        "up": {x: 0, y: 1},
        "down": {x: 0, y: -1},
        "left": {x: 1, y: 0},
        "right": {x: -1, y: 0},
    }

    console.log("running mapLoad")
    //grab the coords of the nearest four rooms in each direction
    //let URoom = gameState.map.rooms[gameState.player.coords.x][Math.min(gameState.map.rooms.length - 1, gameState.player.coords.y + 1)];
    //let DRoom = gameState.map.rooms[gameState.player.coords.x][Math.max(0, gameState.player.coords.y - 1)];
    //let RRoom = gameState.map.rooms[Math.min(gameState.map.rooms[0].length - 1, gameState.player.coords.x + 1)][gameState.player.coords.y];
    //let LRoom = gameState.map.rooms[Math.max(0, gameState.player.coords.x - 1)][gameState.player.coords.y];

    //log the current room using player coords into a variable
    const currentRoom = gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y] 
    console.log("logged current room variable")
    console.log(currentRoom)

    //log the previous coords of the player before moving
    const previousPlayerX = gameState.player.coords.x;
    const previousPlayerY = gameState.player.coords.y;
    console.log(previousPlayerX, previousPlayerY)
    mapMove(direction);

    //okay so now we move while also seeing if it's time for a map transfer
    function mapMove (direction) {
        if (direction) {
            if (gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y].nextMap && direction == gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y].nextMap.direction) {
                console.log("running map transfer")
                gameState.map.mapName = gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y].nextMap.name;
                gameState.player.coords = {x: gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y].nextMap.x, y: gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y].nextMap.y}
                gameState.map.rooms = initialMaps[gameState.map.mapName];
                textField.innerHTML = gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y].textField;
            } else {
                //first check the x coord with moveDelta, then check y in the same way
                if (gameState.map.rooms[gameState.player.coords.x + moveDelta[direction].x] && gameState.map.rooms[gameState.player.coords.x + moveDelta[direction].x][gameState.player.coords.y + moveDelta[direction].y]) {
                    //it's all good so we can move
                    gameState.player.coords.x += moveDelta[direction].x;
                    gameState.player.coords.y += moveDelta[direction].y;
                    textField.innerHTML = gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y].textField;
                } else {
                    //it failed
                    comOutPut.innerHTML = "There is nowhere to go."
                    inputField.value = "";
                    return;
                }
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
            lookInvText: "The note has on it that it was written to Eric by Eric. Who's Eric?",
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
    //to add a command, create a new case statement.
    //PLEASE NOTE THAT ALL COMMANDS HAVE TO BE IN " " BECAUSE THEY'RE STRING VALUES. THIS WILL NOT WORK OTHERWISE.
    //then make sure it's set as !!isCommand("command goes here") (not not the result. the function isCommand returns null if result is false and the string if true.)
    //if you want to use different words for one command, same param of !!isCommand() but you'll make it an array.
        //as an example: !!isCommand(["arrayItem1", "arrayItem2"])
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
                mapLoad("up");
                inputField.value = "";
            break;

            //down
            case !!isCommand(["go down", "go south", "down", "south"]):
                mapLoad("down");
                inputField.value = "";
            break;
            //left
            case !!isCommand(["go left", "go west", "left", "west"]):
                mapLoad("left");
                inputField.value = "";
            break;

            //right
            case !!isCommand(["go right", "go east", "right", "east"]):
                mapLoad("right");
                inputField.value = "";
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
                load()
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
    const picker = document.getElementById("picker");
    picker.style.display = "block";
    picker.addEventListener("change", () => {
        if (picker.isDefaultNamespace.length > 0) {
            comOutPut.innerHTML = "Loading the game. Do not close out of this window.";
            picker.files[0].text()
            .then((result) => gameState = JSON.parse(result))
            console.log(gameState)
        }
    })
}