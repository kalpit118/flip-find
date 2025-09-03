let gameSeq = [];
let userSeq = [];

let btns = ["red","yellow","green","purple"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    }, 1000)
}

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    }, 1000)
}

function levelUp(){
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let randInx = Math.floor(Math.random()*4);
    let randColor = btns[randInx]; 
    let randBtn = document.querySelector(`.${randColor}`)
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}

let playerName = "";
let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];

// Ask for player name on page load
window.onload = function() {
    playerName = prompt("Enter your name:");
    if (!playerName) {
        playerName = "Player";
    }
    let existing = leaderboard.find(p => p.name === playerName);
    if (!existing) {
        leaderboard.push({ name: playerName, score: 0 });
        localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
    }
    h2.innerText = `Welcome, ${playerName}! Press any key to start.`;
    showLeaderboard(); // <-- Add this line to display leaderboard on load
}

// Update leaderboard and show after game over
function updateLeaderboard(score) {
    let idx = leaderboard.findIndex(p => p.name === playerName);
    if (idx !== -1) {
        if (score > leaderboard[idx].score) {
            leaderboard[idx].score = score;
        }
    } else {
        leaderboard.push({ name: playerName, score: score });
    }
    leaderboard.sort((a, b) => b.score - a.score);
    leaderboard = leaderboard.slice(0, 10); // Keep top 10
    localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
}

function showLeaderboard() {
    let lbDiv = document.getElementById("leaderboard");
    if (!lbDiv) return;
    lbDiv.innerHTML = "<h3>Leaderboard</h3>";
    leaderboard.forEach((p, i) => {
        let effect = "";
        if (i === 0) effect = "style='color:gold;font-weight:bold;'";
        else if (i === 1) effect = "style='color:silver;font-weight:bold;'";
        else if (i === 2) effect = "style='color:#cd7f32;font-weight:bold;'";
        lbDiv.innerHTML += `<div ${effect}>${i+1}. ${p.name}: ${p.score}</div>`;
    });
}

// Modify reset and game over logic
function reset(){
    started = false;
    userSeq = [];
    gameSeq = [];
    level = 0;
}

function checkAns(){
    let idx = userSeq.length - 1;

    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length === gameSeq.length){
            setTimeout(levelUp, 1000);
        }
    } else {
        updateLeaderboard(level);
        h2.innerHTML = `Game Over! Your Score was ${level} <br>Press any key to start again`;
        showLeaderboard();
        reset(); 
    }
}

function btnPress(){
    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns();

}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function startGame() {
    if (!started) {
        started = true;
        levelUp();
    }
}

document.addEventListener("keypress", startGame);
document.addEventListener("click", startGame);
document.addEventListener("touchstart", startGame);