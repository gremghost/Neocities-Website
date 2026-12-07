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
var comOutPut = document.getElementById("command-input");
var npcText = document.getElementById("npc-dialogue");
var option1 = document.getElementById("option1");

//funny haha
const funnyAudio = new Audio("https://file.garden/apaKbjpWQoJ0C-1X/Oh%20Brother%2C%20this%20guy%20stinks!.mp3")

//url to leave the game
const exitURL = "/sites/eric's site/eric_homepage.html"

//we need a json file for save / loading so here's where that gets formed

var gameState = {
    player: {
        coords: {
            x: 3,
            y: 0,
        },

        inventory: [],
    },
    map: {
        mapName: "",
        rooms: [
        ]
    }
}

//NPC DOCUMENTATION
    //to add a new npc to the game, first: create a nested object
    //formatting:
    //NPC[number]: [
        //[
            //{parameter: "",}
        //],
    //],

    //ALL FLAGS
    //name: the name for an npc
    //lookText: descriptor text for an npc in the current room
    //hasDiagTree: boolean. true if we connect it to a dialogue tree, false if not
    //diagTreeName: a string to name what dialogue tree is used with the npc.
const mapNPCS = {
    testNPC1: {
        name: "testNPC1", 
        lookText: "Test Description.",
        hasDiagTree: true,
        diagTreeName: "testEvent"
    },
    testNPC2: {
        name: "testNPC2", 
        lookText: "Test Description.",
        hasDiagTree: false,
    },
}

//dialogue system

//dialogue tree objects. used for all text between npcs and the player throughout the game.
//npcDialogue: to be used when an npc talks in a scene
//choice1-3: player responses to the npc. if added, these need additional nested objects to function.
//response1-3: nested objects used to set up responses to options chosen previously. the number after response has to match the object.
const diagTree = {
    testEvent: {
        npcDialogue: "test starter dialogue",
        choice1: "test option 1",
        choice2: "test option 2",
        choice3: "test option 3",

        response1: {
            npcDialogue: "response 1 test",
        },

        response2: {
            npcDialogue: "response 2 test",
        },

        response3: {
            npcDialogue: "response 3 test",
        },
    },
}

//function for dialogue with npcs
function talkTo() {
    //CHECK ONE: does the npc name stored in the current room match the one called in the command?
    if (gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y].NPCS.some((elem) => elem.name == sliceTime(isCommand("talk to")))) {
        npcName = gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y].NPCS[0]
        console.log(npcName)
        //CHECK TWO: is the npc's dialogue tree flag set to true?
        if (npcName.hasDiagTree == true) {
            document.getElementById("dialog-select").style.display = "flex";

            //set variables
            const op1 = document.getElementById("option1");
            const op2 = document.getElementById("option2");
            const op3 = document.getElementById("option3");
            const op1txt = document.getElementById("diag-choice1");
            const op2txt = document.getElementById("diag-choice2");
            const op3txt = document.getElementById("diag-choice3");
            const diagTreeName = npcName.diagTreeName;
            console.log("diagTreeName = ", diagTreeName)

            //fill in the screen with the set dialogue
            npcText.innerHTML = diagTree[diagTreeName].npcDialogue;
            console.log(npcText.innerHTML)
            op1txt.innerHTML = diagTree[diagTreeName].choice1;
            console.log(op1txt.innerHTML)
            op2txt.innerHTML = diagTree[diagTreeName].choice2;
            console.log(op2txt.innerHTML)
            op3txt.innerHTML = diagTree[diagTreeName].choice3;
            console.log(op3txt.innerHTML)

            op1.addEventListener("click", e => {
                npcText.innerHTML = diagTree[diagTreeName].response1.npcDialogue;
                op1.style.display = "none"
                op2.style.display = "none"
                op1txt.style.display = "none"
                op2txt.style.display = "none"
            })

            op2.addEventListener("click", e => {
                npcText.innerHTML = diagTree[diagTreeName].response2.npcDialogue;
                op1.style.display = "none"
                op2.style.display = "none"
                op1txt.style.display = "none"
                op2txt.style.display = "none"
            })

            op3.addEventListener("click", e => {
                npcText.innerHTML = diagTree[diagTreeName].response3.npcDialogue;
                op1.style.display = "none"
                op2.style.display = "none"
                op1txt.style.display = "none"
                op2txt.style.display = "none"
            })

        } else {
            
        }
    } else {
        comOutPut.innerHTML = "Huh? Who are you talking to?"
    }
    const currentRoom = gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y] 
    console.log("logged current room variable")
    console.log(currentRoom)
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
    //NPCS: lists all npcs in a room. pulls from mapNPCS

const initialMaps = {
    ship: [
        [
            {
                hasItem: "note",
                isLocked: false, 
                textField: "Debug testing. Run a command to test something. I also have an NPC in this room. 'testNPC1'", 
                NPCS: 
                    [
                    mapNPCS.testNPC1, 
                    mapNPCS.testNPC2
                    ],
            },//0,0
            {
                isLocked: true,
            },//0,1
            {
                isLocked: false, 
                textField: "",
            },//0,2
        ],
        [
            {
                isLocked: false, 
                textField: "",
            },//1,0
            {
                isLocked: false, 
                textField: "",
            },//1,1
            {
                isLocked: false, 
                textField: "",
            },//1,2
        ],
        [
            {
                isLocked: false, 
                textField: "",
            },//2,0
            {
                isLocked: false, 
                textField: "",
            },//2,1
            {
                isLocked: false,
                textField: "",
            },//2,2
        ],
        [
            {
                isLocked: false, 
                textField: "You awake as your head pounds to what feels like the rhythm of your own heartbeat. You must have been knocked out cold. There's a very loud alarm in the background blaring on loop. Where are you?",
                lookField: "The first thing that catches your eye is a large bookshelf that looks like it's been thrown onto its side. There is also the couch you woke up on. A table sits in the corner with some paper on top. The door is on the far left of the room.",
                //roomObjects: [
                    //roomObjects.threeZeroBookshelf,
                    //roomObjects.threeZeroCouch,
                    //roomObjects.threeZeroTable,
                    //roomObjects.threeZeroDoor,
                //]
            },//3,0
            {
                isLocked: false, 
                textField: "",
            },//3,1
            {
                isLocked: false, 
                textField: "",
            },//3,2
        ],
        [
            {
                isLocked: false, 
                textField: "",
            },//4,0
            {
                isLocked: false, 
                textField: "",
            },//4,1
            {
                isLocked: false,
                textField: "",
            },//4,2
        ],
        [
            {
                isLocked: true,
            },//5,0
            {
                isLocked: false, 
                textField: "",
            },//5,1
            {
                isLocked: true,
            },//5,2
        ],
        [
            {
                isLocked: true,
            },//6,0
            {
                isLocked: false, 
                textField: "",
            },//6,1
            {
                isLocked: true,
            },//6,2
        ],
    ],
}

const mapNames = ["ship", "barrier", "ericHome", "ericLab", "multiHub", "council"]

//THIS HAPPENS ON FIRST LOAD. !!! ONLY RUNS ONCE !!!
//stupid ass javascript bullshit makes this need to be HERE because it takes
//line numbers stupid literally. ok bro
document.addEventListener("DOMContentLoaded", (event) => {
    onLoad();
})

//initial game configuration. manual input required
function onLoad() {
    //set the rooms for the map
    gameState.map.rooms = initialMaps.ship;

    //set the map name
    gameState.map.mapName = "ship";

    //set initial player coords
    gameState.player.coords.x = 3;
    gameState.player.coords.y = 0;

    textField.innerHTML = gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y].textField;
}

//ROOM OBJECT DOCUMENTATION
//this system is interlocked with the item system.
//items can be found on their own OR can be connected to an object in a room.
//if that is the case, we set it up here.

//the main object's name will be the object that goes in the room itself.
//EXAMPLE SET UP:
    //[OBJECT_NAME]: {
    //
    //}
//inside the object, there will be properties, or flags, for the object.
    //flags go here
//there can also be another object for the items if it applies.
//EXAMPLE SET UP:
    //items: {
    //
    //}
//PLEASE NOTE: in this case, it has to be items and not a custom name.
//for all items attached to an object, include it in the items object
//as "items.[ITEM_NAME]." 
//!! IT HAS TO MATCH THE ITEMS ARRAY OTHERWISE IT'LL BREAK !!
//!! IT HAS TO MATCH THE ITEMS ARRAY OTHERWISE IT'LL BREAK !!
//!! IT HAS TO MATCH THE ITEMS ARRAY OTHERWISE IT'LL BREAK !!
//!! IT HAS TO MATCH THE ITEMS ARRAY OTHERWISE IT'LL BREAK !!
//!! IT HAS TO MATCH THE ITEMS ARRAY OTHERWISE IT'LL BREAK !!
//
//flags for roomObjects
//lookOutText: descriptor text for when PLAYER looks at said object (flag name is to match the items array btw. this is very important !!!)
//isNear: boolean variable to detect if we're "close enough" to said object to allow access for the items inside it, if any exist.
    //NOTE: obviously since this is a text adventure we can't actually move like that but let's play pretend
var roomObjects = {
    bookshelf: {
        lookOutText: "As you walk up to it, you realize how much of its contents got thrown everywhere. There's books all over the floor. It's almost harder not to step on them. The more you look at the bookshelf, the more it seems like you could <i>lift it up</i> a bit to see if there's anything that remained inside.",
        isNear: false,
        items: {

        },
    },
    couch: {
        lookOutText: "",
        items: {

        },
    },
    table: {
        lookOutText: "",
        items: {

        },
    },
    door: {
        lookOutText: "",
    },
    window: {
        lookOutText: "",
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
            lookInvText: "",
            lookOutText: "",
            useText: "",
        },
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
                comOutPut.innerHTML = "";
                mapLoad("up");
                inputField.value = "";
            break;

            //down
            case !!isCommand(["go down", "go south", "down", "south"]):
                comOutPut.innerHTML = "";
                mapLoad("down");
                inputField.value = "";
            break;
            //left
            case !!isCommand(["go left", "go west", "left", "west"]):
                comOutPut.innerHTML = "";
                mapLoad("left");
                inputField.value = "";
            break;

            //right
            case !!isCommand(["go right", "go east", "right", "east"]):
                comOutPut.innerHTML = "";
                mapLoad("right");
                inputField.value = "";
            break;

            //--PLAYER COMMANDS--
            //take items
            case !!isCommand("take"):
                comOutPut.innerHTML = "";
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
                comOutPut.innerHTML = "";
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

            case !!isCommand("look"):
                comOutPut.innerHTML = "";
                if (isCommand("look at")) {
                    comOutPut.innerHTML = "";
                    //is it an item or room object we're calling
                    if (Object.keys(items).includes(sliceTime(isCommand("look at")))) {
                        comOutPut.innerHTML = "item test passed"
                        inputField.value = "";
                        break;
                    } else if (Object.keys(roomObjects).includes(sliceTime(isCommand("look at")))) {
                        comOutPut.innerHTML = "roomObject test passed"
                        inputField.value = "";
                        break;
                    } else {
                        comOutPut.innerHTML = "Look at what?"
                        inputField.value = "";
                        break;
                    }

                } else if (isCommand("look around")) {
                    comOutPut.innerHTML = "";
                    if (gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y].lookField) {
                        textField.innerHTML = gameState.map.rooms[gameState.player.coords.x][gameState.player.coords.y].lookField;
                    } else {
                        comOutPut.innerHTML = "That'd be a waste of time."
                    }
                    inputField.value = "";
                    break;
                } else {
                    comOutPut.innerHTML = "At? Around? You do understand that <i>I</i> can't see what you see, right?"
                    inputField.value = "";
                }
            break;

            //talk to
            case !!isCommand("talk to"):
                comOutPut.innerHTML = "";
                talkTo();
                inputField.value = "";
            break;

            //use
            case !!isCommand("use"):
                comOutPut.innerHTML = "";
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
            .then((result) => gameState = structuredClone(JSON.parse(result)))
            console.log(gameState)
        }
    })
}