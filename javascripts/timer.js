
//Clock
function startTime() {
  const today = new Date();
  let h = today.getHours();
  let m = today.getMinutes();
  let s = today.getSeconds();
  m = checkTime(m);
  s = checkTime(s);
  document.getElementById('time').innerHTML =  h + ":" + m;
  setTimeout(startTime, 1000);
}

function checkTime(i) {
  if (i < 10) {i = "0" + i};  // add zero in front of numbers < 10
  return i;
}

startTime();

//Pomo Timer
let focus = 25*60;
let shortbr = 10*60;
let longbr = 15*60;

document.getElementById("focusInput").value = 25;
document.getElementById("shortInput").value = 10;
document.getElementById("longInput").value = 15;

const longValue = document.getElementById("longInput");
const focusValue = document.getElementById("focusInput");
const shortValue = document.getElementById("shortInput");

const saveInputButton = document.getElementById("saveTimerButton");

saveInputButton.addEventListener("click", () => {
    focus = focusValue.value*60;
    shortbr = shortValue.value*60;
    longbr = longValue.value*60;

    // Update time based on selected mode
    const selectedMode = document.querySelector("input[name='mode']:checked").value;

    if (selectedMode === "focus") {
        time = focus;
    } else if (selectedMode === "short") {
        time = shortbr;
    } else if (selectedMode === "long") {
        time = longbr;
    }

    // Update the display
    document.getElementById('pomoTxt').innerHTML = TFormat(time);
    //document.getElementById('pomoTxt').innerHTML = TFormat(focusValue.value*60);
});

let time = focus;
const focusRadio = document.querySelector("input[name='mode'][value='focus']");
document.getElementById("focusModeButton").style.backgroundColor = "#3f4daaff";
focusRadio.checked = true;

//Mode control
const radios = document.querySelectorAll('input[name="mode"]');


document.querySelectorAll(".pomoModeButtons > div").forEach(div => {
    div.addEventListener("click", () => {
        const radio = div.querySelector("input[type='radio']");
        radio.checked = true;

        // Stop timer if running
        stopTimer();
        playing = false;
        document.querySelector("#playButton object")
            .setAttribute("data", "assets/buttonsSvg/playButton.svg");

        // Change mode
        if (radio.value === "focus") {
            time = focus;
            document.getElementById("focusModeButton").style.backgroundColor = "#3f4daaff";
            document.getElementById("shortBModeButton").style.backgroundColor = "#232D6D";
            document.getElementById("longBModeButton").style.backgroundColor = "#232D6D";
        } else if (radio.value === "short") {
            time = shortbr;
            document.getElementById("focusModeButton").style.backgroundColor = "#232D6D";
            document.getElementById("shortBModeButton").style.backgroundColor = "#3f4daaff";
            document.getElementById("longBModeButton").style.backgroundColor = "#232D6D";
        } else if (radio.value === "long") {
            time = longbr;
            document.getElementById("focusModeButton").style.backgroundColor = "#232D6D";
            document.getElementById("shortBModeButton").style.backgroundColor = "#232D6D";
            document.getElementById("longBModeButton").style.backgroundColor = "#3f4daaff";
        }

        // Update display
        document.getElementById('pomoTxt').innerHTML = TFormat(time);

        // Optional printout
        content.textContent = "Selected: " + radio.value;
    });
});

let timerInterval;  

//sound effects
const notif = new Audio("assets/sounds/notif.mp3");
const mouseClick = new Audio("assets/sounds/mouseClick.mp3");

function startTimer() {
    if (timerInterval) return; // prevents duplicate timers

    timerInterval = setInterval(() => {

        if (time <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            notif.play();
            return;
        }

        time--;

        let hours = Math.floor(time / 3600);
        let minutes = Math.floor((time % 3600) / 60);
        let seconds = time % 60;

        const hh = String(hours).padStart(2, "0");
        const mm = String(minutes).padStart(2, "0");
        const ss = String(seconds).padStart(2, "0");

        document.getElementById('pomoTxt').innerHTML = `${hh}:${mm}:${ss}`;

    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function addTime() {
    time += 5*60;
    document.getElementById('pomoTxt').innerHTML = TFormat(time);
}

function resetTimer(){
    stopTimer();
    playing = false;

    // find the currently checked mode:
    const selected = document.querySelector("input[name='mode']:checked");

    if (selected.value === "focus") {
        time = focus;
    } else if (selected.value === "short") {
        time = shortbr;
    } else if (selected.value === "long") {
        time = longbr;
    }

    // update display
    document.getElementById('pomoTxt').innerHTML = TFormat(time);

    // make play button return to play icon
    document.querySelector("#playButton object")
        .setAttribute("data", "assets/buttonsSvg/playButton.svg");
}

//eventListners to for buttons
const playButton = document.getElementById("playButton");
const resetButton = document.getElementById("resetButton");
const addButton = document.getElementById("addButton");
let playing = false;
let control;

//Play Button
playButton.addEventListener("click", () => {
  if (!playing){
    control = "play";
    startTimer();
    playing = true;
    mouseClick.play();
    //document.getElementById("customContent").innerHTML = "control Right Now: " + control
    document.querySelector("#playButton object").setAttribute("data", "assets/buttonsSvg/pauseButton.svg");
  }else {
    control = "pause";
    stopTimer();
    playing = false;
    mouseClick.play();
    //document.getElementById("customContent").innerHTML = "control Right Now: " + control
    document.querySelector("#playButton object").setAttribute("data", "assets/buttonsSvg/playButton.svg");
  }
});

const playObject = document.querySelector("#playButton object");

//makes the svg icon clickable
playObject.addEventListener("load", () => {
    const innerSVG = playObject.contentDocument;

    innerSVG.addEventListener("click", () => {
  if (!playing){
    control = "play";
    startTimer();
    playing = true;
    mouseClick.play();

    //document.getElementById("customContent").innerHTML = "control Right Now: " + control
    document.querySelector("#playButton object").setAttribute("data", "assets/buttonsSvg/pauseButton.svg");
  }else {
    control = "pause";
    stopTimer();
    playing = false;
    mouseClick.play();

    //document.getElementById("customContent").innerHTML = "control Right Now: " + control
    document.querySelector("#playButton object").setAttribute("data", "assets/buttonsSvg/playButton.svg");
  }
    });
});

//Reset Button
resetButton.addEventListener("click", () => {
    playing = false;
    control = "reset";
    mouseClick.play();
    resetTimer();
    document.getElementById('pomoTxt').innerHTML = TFormat(time);
    document.querySelector("#playButton object").setAttribute("data", "assets/buttonsSvg/playButton.svg");
    //document.getElementById("customContent").innerHTML = "control Right Now: " + control
});

const resetObject = document.querySelector("#resetButton object");

resetObject.addEventListener("load", () => {
    const innerSVG = resetObject.contentDocument;

    innerSVG.addEventListener("click", () => {
        playing = false;
        control = "reset";
        mouseClick.play();
        resetTimer();
        document.getElementById('pomoTxt').innerHTML = TFormat(time);
        document.querySelector("#playButton object").setAttribute("data", "assets/buttonsSvg/playButton.svg");
        //document.getElementById("customContent").innerHTML = "control Right Now: " + control
    });
});

//Add Button
addButton.addEventListener("click", () => {
    control = "add";
    mouseClick.play();
    addTime();
    //document.getElementById("customContent").innerHTML = "control Right Now: " + control
});

const addObject = document.querySelector("#addButton object");

addObject.addEventListener("load", () => {
    const innerSVG = addObject.contentDocument;

    innerSVG.addEventListener("click", () => {
        control = "add";
        mouseClick.play();
        addTime();
        //document.getElementById("customContent").innerHTML = "control Right Now: " + control;
    });
});


function TFormat(seconds) {
    const hour = Math.floor(seconds / 3600);
    const minute = Math.floor((seconds % 3600) / 60);
    const second = seconds % 60;

    // Add leading zeros if necessary
    const hh = hour.toString().padStart(2, '0');
    const mm = minute.toString().padStart(2, '0');
    const ss = second.toString().padStart(2, '0');

    return `${hh}:${mm}:${ss}`;
}

document.getElementById('pomoTxt').innerHTML = TFormat(time);



//Edit Pomodoro Timer Panel
const editTimerButton = document.getElementById("editTimerButton");
const closeObject = document.querySelector("#editTimerButton object");

editTimerButton.addEventListener("click", () => {
    document.querySelector(".editTimerPanel").style.display = "flex";
});

closeObject.addEventListener("load", () => {
    const innerSVG = closeObject.contentDocument;

    innerSVG.addEventListener("click", () => {
        document.querySelector(".editTimerPanel").style.display = "flex";
    })

});

const closeButtonEditPanel = document.getElementById("closeButton");

closeButtonEditPanel.addEventListener("click", () => {
    document.querySelector(".editTimerPanel").style.display = "none";
});





