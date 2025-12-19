const boardElement = document.getElementById('board');
const shuffleBtn = document.getElementById('shuffle-btn');
const message = document.getElementById('message');

let tiles = []; // Масив чисел (0 — порожня клітинка)
const size = 4;

// Ініціалізація зібраного поля
function initGame() {
    tiles = [...Array(size * size).keys()].map(x => (x + 1) % (size * size));
    render();
}

// Малювання дошки
function render() {
    boardElement.innerHTML = '';
    tiles.forEach((tileValue, index) => {
        const tileDiv = document.createElement('div');
        tileDiv.classList.add('tile');
        if (tileValue === 0) {
            tileDiv.classList.add('empty');
            tileDiv.textContent = '';
        } else {
            tileDiv.textContent = tileValue;
            tileDiv.addEventListener('click', () => moveTile(index));
        }
        boardElement.appendChild(tileDiv);
    });
}

// Логіка переміщення
function moveTile(index) {
    const emptyIndex = tiles.indexOf(0);
    const neighbors = getNeighbors(emptyIndex);

    if (neighbors.includes(index)) {
        swap(index, emptyIndex);
        render();
        checkWin();
    }
}

function getNeighbors(index) {
    const neighbors = [];
    const row = Math.floor(index / size);
    const col = index % size;

    if (row > 0) neighbors.push(index - size); // зверху
    if (row < size - 1) neighbors.push(index + size); // знизу
    if (col > 0) neighbors.push(index - 1); // зліва
    if (col < size - 1) neighbors.push(index + 1); // справа

    return neighbors;
}

function swap(i, j) {
    [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
}

// Автоматичне перемішування (гарантовано розв'язне)
function shuffle() {
    message.textContent = '';
    let shuffleMoves = 200; // Кількість випадкових кроків
    
    for (let i = 0; i < shuffleMoves; i++) {
        const emptyIndex = tiles.indexOf(0);
        const neighbors = getNeighbors(emptyIndex);
        const randomNeighbor = neighbors[Math.floor(Math.random() * neighbors.length)];
        swap(emptyIndex, randomNeighbor);
    }
    render();
}

function checkWin() {
    const winningState = [...Array(size * size).keys()].map(x => (x + 1) % (size * size));
    if (tiles.every((val, index) => val === winningState[index])) {
        message.textContent = "Вітаємо! Ви зібрали пазл!";
    }
}

shuffleBtn.addEventListener('click', shuffle);

// Запуск гри
initGame();