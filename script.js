let timer;
let timeLeft = 25 * 60; // 25 minutes in seconds

const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const activeTaskArea = document.getElementById('activeTaskArea');
const currentTaskDisplay = document.getElementById('currentTaskDisplay');
const timerDisplay = document.getElementById('timer');

// Function to set the task
addBtn.addEventListener('click', () => {
    const task = taskInput.value;
    if (task === "") return alert("Please enter a task!");
    
    currentTaskDisplay.innerText = "Goal: " + task;
    activeTaskArea.style.display = "block";
    taskInput.value = ""; // Clear input
});

function updateTimer() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    
    // Add a leading zero if seconds < 10
    seconds = seconds < 10 ? '0' + seconds : seconds;
    
    timerDisplay.innerHTML = `${minutes}:${seconds}`;
    
    if (timeLeft <= 0) {
        clearInterval(timer);
        alert("Task time is up! Take a break.");
    } else {
        timeLeft--;
    }
}

function startTimer() {
    clearInterval(timer); // Prevent multiple timers running
    timer = setInterval(updateTimer, 1000);
}

function resetTimer() {
    clearInterval(timer);
    timeLeft = 25 * 60;
    timerDisplay.innerHTML = "25:00";
}