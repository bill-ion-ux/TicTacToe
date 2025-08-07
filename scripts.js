const cells = document.querySelectorAll('.cell');
const btn = document.querySelector('#restartbtn');
let statusText = document.querySelector('#statusText');
let running = false;
let currentPlayer = 'X';
let options = [" ", " ", " " ," ", " ", " " ," ", " ", " "];
const win = 
[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,6],
    [2,4,6]
];
intializeGame();

function intializeGame(){
    running = true; 
    cells.forEach(cell => cell.addEventListener('click', cellClicked));
    btn.addEventListener('click', restart);
    

}

function cellClicked(){
    if(this.textContent != "" || running == false ){
        return;
    }
    let index = this.dataset.cellIndex;
    this.textContent = currentPlayer;
    updateOptions(index , currentPlayer);
    checkWinner();

}
function updatePlayer(){
    currentPlayer = currentPlayer == 'X' ? 'O': 'X'; 
    statusText.textContent = `${currentPlayer} turn`;
}
function updateOptions(cell, text){
    options[cell] = text;
}

function checkWinner(){
    let roundWon = false;
    for(let i = 0; i < win.length ; i++){
        let int1 = win[i][0];
        let int2 = win[i][1];
        let int3 = win[i][2];
        if(options[int1] == "" || options[int2] == " " || options[int3] == " "){
            continue;
        }
        if(options[int1] !== " " && options[int1] == options[int2] && options[int2] == options[int3]){
            running = false;
            roundWon = true;
            break;
        }
    }
    if(roundWon){
        statusText.textContent = `${currentPlayer} won`;
    }else if(!options.includes(" ")){
        statusText.textContent = "Draw";
    }else{
        updatePlayer();
    }
}
function restart(){
    options = [" ", " ", " " ," ", " ", " " ," ", " ", " "];
    currentPlayer = 'X';
     cells.forEach(cell => cell.textContent = "");
    running = true;
}