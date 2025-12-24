const stopBtn = document.querySelector("#stopBtn");
const startBtn = document.querySelector("#startBtn");
const resetBtn = document.querySelector("#resetBtn");
const timerDisplay = document.querySelector(".timerDisplay");

let msec = 0;
let secs = 0;
let mins = 0;

let timerId = null;

//start btn
startBtn.addEventListener("click", ()=>{
    if(timerId !== null){
        clearInterval(timerId);
    }
    timerId = setInterval(startTimer, 10);
});

//stop btn
stopBtn.addEventListener("click", ()=>{
   clearInterval(timerId);
});

//reset btn
resetBtn.addEventListener("click", ()=>{
   clearInterval(timerId);
   msec =  secs = mins = 0;
   timerDisplay.textContent = `00 : 00 : 00`;
});


function startTimer(){
   msec++;
   if(msec == 100){
     msec = 0;
     secs++;
     if(secs == 60){
        secs = 0;
        mins++;
     }
   }

  let msecDisplay = msec < 10 ? `0${msec}` : msec;
  let secsDisplay = secs < 10 ? `0${secs}` : secs;
  let minsDisplay = mins < 10 ? `0${mins}` : mins;

  timerDisplay.textContent = `${minsDisplay} : ${secsDisplay} : ${msecDisplay}`;
};