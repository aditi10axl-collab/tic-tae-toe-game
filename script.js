let currentPlayer = "X";
let gameState = ["", "", "", "", "", "", "", "", ""]; 
let isGameActive = true;

const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], 
    [0, 3, 6], [1, 4, 7], [2, 5, 8], 
    [0, 4, 8], [2, 4, 6]             
];

function handleClick(cell, index) {
    if (gameState[index] !== "" || !isGameActive) {
        return;
    }

    gameState[index] = currentPlayer;
    cell.innerHTML = currentPlayer;
    
    if (currentPlayer === "X") {
        cell.classList.add('x-class');
    } else {
        cell.classList.add('o-class');
    }

    checkResult();
}

function checkResult() {
    let roundWon = false;

    for (let i = 0; i < winningConditions.length; i++) {
        const winCondition = winningConditions[i];
        if (gameState[winCondition[0]] === '' || gameState[winCondition[1]] === '' || gameState[winCondition[2]] === '') {
            continue;
        }
        if (gameState[winCondition[0]] === gameState[winCondition[1]] && gameState[winCondition[1]] === gameState[winCondition[2]]) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        document.getElementById('status').innerHTML = `🎉 Player ${currentPlayer} Wins!`;
        isGameActive = false;
        
        // 🎉 CONFETTI BLAST CELEBRATION!
        confetti({
            particleCount: 150,
            spread: 80,
            origin: { y: 0.6 }
        });
        
        return;
    }

    if (!gameState.includes("")) {
        document.getElementById('status').innerHTML = "🤝 Game Draw!";
        isGameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    document.getElementById('status').innerHTML = `Player ${currentPlayer}'s Turn`;
}

function resetGame() {
    currentPlayer = "X";
    gameState = ["", "", "", "", "", "", "", "", ""];
    isGameActive = true;
    document.getElementById('status').innerHTML = "Player X's Turn";
    
    const cells = document.querySelectorAll('.cell');
    cells.forEach(cell => {
        cell.innerHTML = "";
        cell.classList.remove('x-class', 'o-class');
    });
}