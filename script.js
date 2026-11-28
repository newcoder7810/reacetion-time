const signal = documentt .getElementById("message");
const startButton = document .getElementById("startButton");

let startTime;
let canClick = false;

startButton.addEventListener("click", function () {
  signal.textContent = "Wait......."
  
  let randomDelay = Math.floor(Math.random() * 4000) + 1000;

  setTimeout(function () {
    singal.textContent = "NOW!!!!!";
    startTime = performance.now();
    canClick = true;
  }, randomDelay);

});

signal.addEventListener("click",function() {

  if (canClick == true) {
  
  const endTime = performance.now();
  const reactionTime= endTime - startTime;
  signal.textContent = 
    "Reaction time: " + Math.round(reactionTime) + "ms";

  canClick = false;

  }
});
