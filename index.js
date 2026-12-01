// Select HTML elements
const nameInput = document.getElementById("nameInput");
const startButton = document.getElementById("startButton");
const greeting = document.getElementById("greeting");
const timer = document.getElementById("timer");
const colorBox = document.getElementById("colorBox");
const finalMessage = document.getElementById("finalMessage");

const colors = ["red", "blue", "green", "orange", "purple"];

startButton.addEventListener("click", function () {
  // Get the name and change it to upper case
  const name = nameInput.value.trim().toUpperCase();
  greeting.textContent = "Hello " + name;

  // Bonus: disable the button so only one timer can run
  startButton.disabled = true;

  // Reset the page
  let count = 5;
  timer.textContent = count;
  finalMessage.textContent = "";
  colorBox.style.backgroundColor = "lightgray";

  // Repeat every 1 second
  const intervalId = setInterval(function () {
    count--;
    timer.textContent = count;
    // count goes 4,3,2,1,0 so it picks a different color each time
    colorBox.style.backgroundColor = colors[count];

    if (count === 0) {
      clearInterval(intervalId); // stop the timer
      finalMessage.textContent = "Finished";
      startButton.disabled = false;
    }
  }, 1000);
});
