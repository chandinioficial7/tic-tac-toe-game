const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const emoji = document.getElementById("emoji");

let playerScore = 0;
let computerScore = 0;

let board = Array(16).fill("");
let gameOver = false;

const winPatterns = [

[0,1,2,3],
[4,5,6,7],
[8,9,10,11],
[12,13,14,15],

[0,4,8,12],
[1,5,9,13],
[2,6,10,14],
[3,7,11,15],

[0,5,10,15],
[3,6,9,12]

];

const clickSound = new Audio("https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3");
const winSound = new Audio("https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3");

cells.forEach(cell=>{
    cell.addEventListener("click",playerMove);
});

function playerMove(){

    let index=this.dataset.index;

    if(board[index]!=="" || gameOver){
        return;
    }

    clickSound.play();

    board[index]="X";
    this.textContent="X";

    if(checkWinner("X")){

        playerScore++;

        document.getElementById("playerScore").textContent=playerScore;

        emoji.innerHTML="🕺🎉🏆";

        statusText.textContent="You Win!";

        winSound.play();

        alert("Congratulations! You Won!");

        gameOver=true;

        return;
    }

    if(board.every(cell=>cell!=="")){
        statusText.textContent="Draw!";
        emoji.innerHTML="🤝";
        return;
    }

    setTimeout(computerMove,500);
}

function computerMove(){

    let empty=[];

    board.forEach((v,i)=>{
        if(v===""){
            empty.push(i);
        }
    });

    if(empty.length===0){
        return;
    }

    let move=empty[Math.floor(Math.random()*empty.length)];

    board[move]="O";
    cells[move].textContent="O";

    if(checkWinner("O")){

        computerScore++;

        document.getElementById("computerScore").textContent=computerScore;

        emoji.innerHTML="👎💻";

        statusText.textContent="Computer Wins!";

        alert("Computer Won!");

        gameOver=true;

        return;
    }

    if(board.every(cell=>cell!=="")){
        statusText.textContent="Draw!";
        emoji.innerHTML="🤝";
        return;
    }

    statusText.textContent="Your Turn (X)";
}

function checkWinner(player){

    return winPatterns.some(pattern=>
        pattern.every(index=>
            board[index]===player
        )
    );
}

function toggleDarkMode(){

    document.body.classList.toggle("dark");
}

function restartGame(){

    const colors=[
        "linear-gradient(45deg,#ff6b6b,#feca57)",
        "linear-gradient(45deg,#48dbfb,#1dd1a1)",
        "linear-gradient(45deg,#5f27cd,#ff9ff3)",
        "linear-gradient(45deg,#00d2d3,#54a0ff)",
        "linear-gradient(45deg,#ff9a9e,#fad0c4)"
    ];

    document.querySelector(".board").style.background=
    colors[Math.floor(Math.random()*colors.length)];

    board=Array(16).fill("");

    cells.forEach(cell=>{
        cell.textContent="";
    });

    emoji.innerHTML="";

    gameOver=false;

    statusText.textContent="Your Turn (X)";
}
function playClickSound() {
  const audio = new Audio("https://www.soundjay.com/buttons/sounds/button-09.mp3");
  audio.play();
}
playClickSound();
