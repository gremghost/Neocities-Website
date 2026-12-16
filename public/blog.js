//for page size specifically
var desktopWidth = window.innerWidth;
var desktopHeight = window.innerHeight;

function variableInitialize() {
    desktopWidth = window.innerWidth;
    desktopHeight = window.innerHeight;
}

const taskbar = document.getElementById("bar-buttons");

var taskbarButton;

//--OBJECT DEFINITIONS--

//eventually these will prob be dynamically created somehow
const winElems = [
    {
        windowType: "properties",
        subtype: "display-properties",
        dataWinID: "propwin",
        isOpen: false,
        hasTaskbarButton: false,
    },
    {
        windowType: "folder",
        subtype: "blog",
        dataWinID: "folwin",
        isOpen: false,
        hasTaskbarButton: false,
    },
    {
        windowType: "window",
        subtype: "text-document",
        dataWinID: "win1",
        hasTaskbarButton: false,
    },
];

const desktopIcons = [
    {
        type: "my-computer",
        hasWindow: true,
    },
    {
        type: "my-documents",
        hasWindow: true,
    },
    {
        type: "internet-explorer",
        hasWindow: true,
    },
    {
        type: "network-neighborhood",
        hasWindow: false,
    },
    {
        type: "recycle-bin",
        hasWindow: true,
    },
    {
        type: "msn",
        hasWindow: false,
    },
    {
        type: "online-services",
        hasWindow: false,
    },
    {
        type: "outlook",
        hasWindow: true,
    },
    {
        type: "internet-connect",
        hasWindow: false,
    },
    {
        type: "blog-entries",
        hasWindow: true,
    }
]

//--WINDOW FUNCTIONALITY--

//variable defining
const desktopIcon = document.getElementsByClassName("desktop-icon");
const minimizeButton =  document.getElementsByClassName("minimize-button");
const taskClose = document.getElementsByClassName("taskbar-button")

//for all icons, add an event listener listening for the user to double click on it
for (const elem of desktopIcon) {
    elem.addEventListener("dblclick", (event) => {
        openWin(event.target);
    })

    elem.addEventListener("click", (event) => {
        iconState(event.currentTarget);
    })
}

function iconState(elem) {
    const iconText = document.getElementById(elem.getAttribute("data-text-id"));
    console.log(iconText)
    iconText.style.paddingTop = "1px";
    iconText.style.height = "10pt";
    iconText.style.backgroundColor = "#000080";
    iconText.style.border = "1px dotted #FFFF7F";
}

function openWin(elem) {
    const winOpen = document.getElementById(elem.getAttribute("data-win-id"));
    //var iconText = document.getElementById(elem.getAttribute("data-text-id"));
    console.log(winOpen)
    //check for window type to determine folder vs window
    for (const window of winElems) {
        //console.log(window["dataWinID"])
        switch (window["windowType"]) {
        case "window":
            //iconText.style.paddingTop = "0px";
            //iconText.style.height = "10pt";
            //iconText.style.backgroundColor = "";
            //iconText.style.border = "none";
            //check if the id matches the id stored in the array
            if (window["dataWinID"] == elem.getAttribute("data-win-id")) {
                //console.log("window")
                //it matches so "create" a new window
                winOpen.style.display = "block";
                //check if a taskbar button has been created or not
                if (window["hasTaskbarButton"] != true) {
                    //create one, then mark it as existing so we don't create another one
                    createTaskButton(elem);
                    window.hasTaskbarButton = true;
                }
            }
        break;
        
        case "folder":
            //iconText = document.getElementById(elem.getAttribute("data-text-id"));
            //iconText.style.paddingTop = "0px";
            //iconText.style.height = "10pt";
            //iconText.style.backgroundColor = "";
            //iconText.style.border = "none";

            //check if the id matches the id stored in the array
            if (window["dataWinID"] == elem.getAttribute("data-win-id")) {
                //check if the specific folder has already been opened
                if (window["isOpen"] != true) {
                    //console.log("folder");
                    //it matches so "create" a new window
                    winOpen.style.display = "block";
                    //unlike regular windows, the same folder cannot be opened more than once in windows 98. so we lock that with this
                    window.isOpen = true;
                    //check if a taskbar button has been created or not
                    if (window["hasTaskbarButton"] != true) {
                        //create one, then mark it as existing so we don't create another one
                        createTaskButton(elem);
                        window.hasTaskbarButton = true;
                    }
                }
            }
        break;

        case "properties":
            //iconText = document.getElementById(elem.getAttribute("data-text-id"));
            //iconText.style.paddingTop = "0px";
            //iconText.style.height = "10pt";
            //iconText.style.backgroundColor = "";
            //iconText.style.border = "none";

            //check if the id matches the id stored in the array
            if (window["dataWinID"] == elem.getAttribute("data-win-id")) {
                //check if the specific folder has already been opened
                if (window["isOpen"] != true) {
                    console.log("folder");
                    //it matches so "create" a new window
                    winOpen.style.display = "block";
                    console.log(winOpen)
                    //unlike regular windows, the same folder cannot be opened more than once in windows 98. so we lock that with this
                    window.isOpen = true;
                    //check if a taskbar button has been created or not
                    if (window["hasTaskbarButton"] != true) {
                        //create one, then mark it as existing so we don't create another one
                        createTaskButton(elem);
                        window.hasTaskbarButton = true;
                    }
                }
            }
        break;
        }
    }

    //put it in html inside taskbar
    function createTaskButton(elem) {
        //initial definitions for html
        taskbarButton = document.createElement("div"); //set specific element to create
        taskbarButton.className = "taskbar-button" //class name
        taskbarButton.setAttribute("data-id", elem.dataset.winId); //any data attributes, we add here

        //initial defintions for css
        taskbarButton.style.position = "relative"; //set the position
        taskbarButton.style.width = "160px"; //set the width
        winOpen.style.setProperty("--taskbutton-width", "160px") //width for variable (used for animations)
        taskbarButton.style.height = "22px"; //set the height
        taskbarButton.style.marginLeft = "3px;" //set any margins
        taskbarButton.style.backgroundColor = "yellow"; //for testing purposes, sets bg color

        //add it to the DOM
        taskbar.appendChild(taskbarButton);
        winOpen.style.setProperty("--taskbutton-top", taskbarButton.getBoundingClientRect().top + "px") //top / x for variable (used for animations)
        winOpen.style.setProperty("--taskbutton-left", taskbarButton.getBoundingClientRect().left + "px") //left / y for variable (used for animations)
    }
}

//for wallpaper changing
//this is gonna be hacky as fuck

function wallpaperChange(wallpaperName) {
    var center = true;
    var tile = false;
    var stretch = false;

    if (wallpaperName == "none") {
        document.getElementById("preview").style.backgroundColor = "#008080"
    }

    document.getElementById("preview").style.backgroundImage = "url(/images/blog/wallpapers/" + wallpaperName + ".webp)";
    var newWallpaper = "url(/images/blog/wallpapers/" + wallpaperName + ".webp)";

    const test = document.getElementById("wallSelect");
    var applyToDesktop = false;

    test.addEventListener("change", handleSelectChange);

    function handleSelectChange(event) {
        const currentValue = event.target.value;
        const preview = document.getElementById("preview");

        switch (currentValue) {
            case "Center":
                preview.style.backgroundSize = "25%"
                preview.style.backgroundPosition = "center center";
                preview.style.backgroundRepeat = "no-repeat";

                center = true;
                tile = false;
                stretch = false;
            break
            case "Tile":
                preview.style.removeProperty('background-position')
                preview.style.backgroundSize = "25%"
                preview.style.backgroundRepeat = "repeat"

                center = false;
                tile = true;
                stretch = false;
            break
            case "Stretch":
                preview.style.removeProperty('background-position')
                preview.style.backgroundSize = "100% 100%"
                preview.style.backgroundRepeat = "no-repeat"

                center = false;
                tile = false;
                stretch = true;
            break
        }
    }


    document.getElementsByClassName("ok-button")[0].addEventListener("click", () => {
        applyToDesktop = true;
        document.body.style.backgroundImage = newWallpaper;

        if (center == true) {
            document.body.style.backgroundPosition = "center center";
            document.body.style.backgroundRepeat = "no-repeat";
            document.body.style.removeProperty('background-size')
            console.log("center = true");
        }

        if (tile == true) {
            document.body.style.removeProperty('background-position')
            document.body.style.removeProperty('background-size')
            document.body.style.backgroundRepeat = "repeat"
            console.log("tile = true");
        }

        if (stretch == true) {
            document.body.style.removeProperty('background-position')
            document.body.style.backgroundSize = "100% 100%"
            document.body.style.backgroundRepeat = "no-repeat"
            console.log("stretch = true");
        }

        close(document.getElementById("propwin"));
    })

    document.getElementsByClassName("apply-button")[0].addEventListener("click", () => {
        document.body.style.backgroundImage = newWallpaper;

        if (center == true) {
            document.body.style.backgroundPosition = "center center";
            document.body.style.backgroundRepeat = "no-repeat";
            document.body.style.removeProperty('background-size')
            console.log("center = true");
        }

        if (tile == true) {
            document.body.style.removeProperty('background-position')
            document.body.style.removeProperty('background-size')
            document.body.style.backgroundRepeat = "repeat"
            console.log("tile = true");
        }

        if (stretch == true) {
            document.body.style.removeProperty('background-position')
            document.body.style.backgroundSize = "100% 100%"
            document.body.style.backgroundRepeat = "no-repeat"
            console.log("stretch = true");
        }
    })  
}

//--ACTIVE vs INACTIVE STATE
const actWindow = document.getElementsByClassName("window")
var previousWin;

for (const elem of actWindow) {
    elem.addEventListener("mousedown", (event) => {
        activeElem(event.currentTarget);
    })
}

//bugs:
function activeElem(elem) {
    //initial check: is there a window that was active before this was ran?
    if (previousWin) {
        //set z-index to 0 if new window became active
        previousWin.classList.remove("active")
        previousWin.style.zIndex = 0;
        //set z-index to 1 for new window
        elem.style.zIndex = 1;

        //set a class
        elem.classList.add("active")

        //store it so it can be marked as inactive when needed
        previousWin = elem;
    } else {
        previousWin = elem;
    }
}

// --WINDOW DRAGGABILITY (courtesy of w3schools as i did not write this code)--
// Make the DIV element draggable:
dragElement(document.getElementById("folwin"));
dragElement(document.getElementById("propwin"));
dragElement(document.getElementById("win1"));

function dragElement(elmnt) {
  var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
  if (document.getElementById(elmnt.id + "header")) {
    // if present, the header is where you move the DIV from:
    document.getElementById(elmnt.id + "header").onmousedown = dragMouseDown;
  } else {
    // otherwise, move the DIV from anywhere inside the DIV:
    elmnt.onmousedown = dragMouseDown;
  }

  function dragMouseDown(e) {
    e = e || window.event;
    e.preventDefault();
    // get the mouse cursor position at startup:
    pos3 = e.clientX;
    pos4 = e.clientY;
    document.onmouseup = closeDragElement;
    // call a function whenever the cursor moves:
    document.onmousemove = elementDrag;
  }

  function elementDrag(e) {
    e = e || window.event;
    e.preventDefault();
    // calculate the new cursor position:
    pos1 = pos3 - e.clientX;
    pos2 = pos4 - e.clientY;
    pos3 = e.clientX;
    pos4 = e.clientY;
    // set the element's new position:
    elmnt.style.setProperty("--win-top", Math.max(0, Math.min(elmnt.offsetTop - pos2, desktopHeight - elmnt.clientHeight)) + "px");
    elmnt.style.setProperty("--win-left", Math.max(0, Math.min(elmnt.offsetLeft - pos1, desktopWidth - elmnt.clientWidth)) + "px");
    elmnt.style.setProperty("--resize-top", Math.max(0, Math.min(elmnt.offsetTop - pos2, desktopHeight - elmnt.clientHeight)) + "px");
    elmnt.style.setProperty("--resize-left", Math.max(0, Math.min(elmnt.offsetLeft - pos1, desktopWidth - elmnt.clientWidth)) + "px");
  }

  function closeDragElement() {
    // stop moving when mouse button is released:
    document.onmouseup = null;
    document.onmousemove = null;
  }
}


// --MIN, MAX, CLOSE BUTTON FUNCTIONALITY--
//minimizing a window function

for (const elem of minimizeButton) {
    elem.addEventListener("click", (event) => {
        minimize(event.target);
    })
}

function minimize(elem) {
    const min = document.getElementById(elem.getAttribute("data-id"));
    const titleBar = min.querySelector(".title-bar-anim");
    const title = min.querySelector(".title-anim");
    //console.log(min);

    manualWidth = min.style.width;
    console.log("manualWidth = ", manualWidth);
    manualHeight = min.style.height;
    console.log("manualHeight = ", manualHeight);

    //change style of element on html side to be display: none
    titleBar.style.display = "flex";
    title.style.display = "flex";
    titleBar.classList.add("min-shrink");
    title.classList.add("min-shrink");
    
    min.style.setProperty("--win-width", manualWidth || min.style.getPropertyValue("--win-width"))
    min.style.setProperty("--win-height", manualHeight || min.style.getPropertyValue("--win-height"))

    setTimeout(() => {
        min.classList.remove("min-get-the-fuck-back-here");
        min.classList.add("min-get-the-fuck-out-of-the-way");
        document.body.style.overflow = "hidden";
        titleBar.style.display = "none";
        title.style.display = "none";
        titleBar.classList.remove("min-shrink");
        title.classList.remove("min-shrink");
    }, 300)

    //for each one, go to exist and make it exist again once clicked
    for (const elem of taskClose) {
        elem.addEventListener("click", (event) => {
            exist(event.currentTarget);
        })
    }
}

function exist(elem) {
    const win = document.getElementById(elem.getAttribute("data-id"));
    const titleBar = win.querySelector(".title-bar-anim");
    const title = win.querySelector(".title-anim");
    //console.log(win);

    //change style of element on html side to be display: block
    titleBar.style.display = "flex";
    title.style.display = "flex";
    titleBar.classList.add("min-grow");
    title.classList.add("min-grow");

    setTimeout(() => {
        win.classList.remove("min-get-the-fuck-out-of-the-way");
        win.classList.add("min-get-the-fuck-back-here")
        titleBar.style.display = "none";
        title.style.display = "none";
        titleBar.classList.remove("min-grow");
        title.classList.remove("min-grow");
    }, 300)
}

//maximizing a window
const maxButton = document.getElementsByClassName("maximize-button");

var previousWidth;
var previousHeight;
var previousTop;
var previousLeft;

var maxClicked = false;

for (const elem of maxButton) {
    elem.addEventListener("click", (event) => {
        maximize(event.target)
    })
}

function maximize(elem) {
    console.log(elem);

    //set up variables for the function
    const max = document.getElementById(elem.getAttribute("data-id")); //pull the id of the window from the maximize button
    console.log(max)
    const titleBar = max.querySelector(".title-bar-anim"); //using that id, pull the ids of this and title anim
    const title = max.querySelector(".title-anim");

    if (maxClicked != true) {
        max.style.setProperty("--win-width", max.style.width || max.style.getPropertyValue("--win-width")) //set css vars to either what they're already set to or to a manual value if window was human-resized
        max.style.setProperty("--win-height", max.style.height || max.style.getPropertyValue("--win-height")) 
        max.style.setProperty("--resize-width", max.style.width || max.style.getPropertyValue("--win-width"))
        max.style.setProperty("--resize-height", max.style.height || max.style.getPropertyValue("--win-height")) 
        
        max.style.removeProperty("width");
        max.style.removeProperty("height");

        //store previous width and height (note that these are different than the manual resizing info) ((might be unnecessary))
        previousWidth = max.style.getPropertyValue("--win-width")
        //console.log("previousWidth = ", previousWidth);
        previousHeight = max.style.getPropertyValue("--win-height");
        console.log("previousHeight = ", previousHeight);
        previousTop = max.style.getPropertyValue("--win-top")
        previousLeft = max.style.getPropertyValue("--win-left")

        //here we maximize the window element
        titleBar.style.display = "flex"; //these 4 lines are to turn on the elements that get animated
        titleBar.classList.add("max-grow"); //then add the class to make the animation start
        title.style.display = "flex";
        title.classList.add("max-grow");

        //this only gets applied [effectively] after the animation
        setTimeout(() => {
            //change the element's width, height, top, and left
            max.style.setProperty("--win-width", "100%");
            max.style.setProperty("--win-height", "calc(100% - 28px)");
            max.style.setProperty("--win-top", "0");
            max.style.setProperty("--win-left", "0");
    
            //maximized windows cannot be resized, so disable
            max.style.setProperty("resize", "none")

            //turn off the animation
            titleBar.style.display = "none";
            title.style.display = "none";
            titleBar.classList.remove("max-grow");
            title.classList.remove("max-grow");
        }, 300)

        maxClicked = true;
    } else {
        //add the class for shrinking animation and turn it on
        titleBar.style.display = "flex";
        title.style.display = "flex";
        titleBar.classList.add("max-shrink");
        title.classList.add("max-shrink");

        setTimeout(() => {
            max.style.setProperty("--win-width", max.style.width || previousWidth);
            max.style.setProperty("--win-height", max.style.height || previousHeight);
            max.style.setProperty("--win-top", previousTop);
            max.style.setProperty("--win-left", previousLeft);
            max.style.setProperty("resize", "both")
            titleBar.style.display = "none";
            title.style.display = "none";
            titleBar.classList.remove("max-shrink");
            title.classList.remove("max-shrink");
        }, 300)
        maxClicked = false;
    }
}

//closing a window
const closeButton = document.getElementsByClassName("close-button");

for (const elem of closeButton) {
    elem.addEventListener("click", (event) => {
        close(event.target);
    })
}

function close(elem) {
    console.log(elem)
    const close = document.getElementById(elem.getAttribute("data-id"));

    for (const window of winElems) {
        console.log(window["dataWinID"])
        switch (window["windowType"]) {
        case "window":
            if (window["dataWinID"] == elem.getAttribute("data-id")) {
                console.log("window")
                close.style.display = "none";
                taskClose[0].remove();
                window.hasTaskbarButton = false;
            }
        break;
        
        case "folder":
            if (window["dataWinID"] == elem.getAttribute("data-id")) {
                if (window["isOpen"] != true) {
                    break;
                } else {
                    console.log("is opened lolz")
                    close.style.display = "none";
                    window.isOpen = false;
                    taskClose[0].remove();
                    window.hasTaskbarButton = false;
                }
            }
        break;

        case "properties":
            if (window["dataWinID"] == elem.getAttribute("data-id")) {
                if (window["isOpen"] != true) {
                    break;
                } else {
                    console.log("is opened lolz")
                    close.style.display = "none";
                    window.isOpen = false;
                    taskClose[0].remove();
                    window.hasTaskbarButton = false;
                }
            }
        break;
        } 
    }

    //references class and deletes the first one in the class, which happens to be the one thats closed out first so it works
}