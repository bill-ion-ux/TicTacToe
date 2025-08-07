/*
 * Tic-Tac-Toe Game Implementation
 * 
 * This code implements a simple Tic-Tac-Toe game with the following features:
 * - Player turns (X and O)
 * - Win condition checking
 * - Draw detection
 * - Game restart functionality
 */

// DOM Elements
const cells = document.querySelectorAll('.cell'); // All game board cells
const btn = document.querySelector('#restartbtn'); // Restart button
let statusText = document.querySelector('#statusText'); // Game status display

// Game State Variables
let running = false; // Tracks if game is active
let currentPlayer = 'X'; // Tracks current player (X starts)
let options = [" ", " ", " " ," ", " ", " " ," ", " ", " "]; // Represents game board state

// Winning Combinations (indices of cells that form a win)
const win = 
[
    [0,1,2], // Top row
    [3,4,5], // Middle row
    [6,7,8], // Bottom row
    [0,3,6], // Left column
    [1,4,7], // Middle column
    [2,5,8], // Right column
    [0,4,8], // Diagonal top-left to bottom-right
    [2,4,6]  // Diagonal top-right to bottom-left
];

// Initialize the game by setting up event listeners
intializeGame();

/**
 * Initializes the game by:
 * - Setting the game state to running
 * - Adding click event listeners to all cells
 * - Adding click event listener to restart button
 */
function intializeGame(){
    running = true; 
    cells.forEach(cell => cell.addEventListener('click', cellClicked));
    btn.addEventListener('click', restart);
}

/**
 * Handles cell click events during the game
 * - Does nothing if cell is already occupied or game isn't running
 * - Updates the cell with current player's symbol
 * - Updates the game state
 * - Checks for a winner or draw
 */
function cellClicked(){
    if(this.textContent != "" || running == false ){
        return;
    }
    let index = this.dataset.cellIndex;
    this.textContent = currentPlayer;
    updateOptions(index , currentPlayer);
    checkWinner();
}

/**
 * Switches the current player and updates the status display
 */
function updatePlayer(){
    currentPlayer = currentPlayer == 'X' ? 'O': 'X'; 
    statusText.textContent = `${currentPlayer} turn`;
}

/**
 * Updates the game state array with the current move
 * @param {number} cell - The index of the cell that was clicked
 * @param {string} text - The current player's symbol (X or O)
 */
function updateOptions(cell, text){
    options[cell] = text;
}

/**
 * Checks if the current player has won or if the game is a draw
 * - Compares current board state against all winning combinations
 * - Updates game status if there's a winner or draw
 * - Otherwise switches to next player
 */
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

/**
 * Resets the game to its initial state:
 * - Clears the game board array
 * - Resets current player to X
 * - Clears all cell contents
 * - Sets game state to running
 */
function restart(){
    options = [" ", " ", " " ," ", " ", " " ," ", " ", " "];
    currentPlayer = 'X';
    cells.forEach(cell => cell.textContent = "");
    running = true;
}