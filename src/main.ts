// 游戏常量
const BOARD_SIZE = 15; // 棋盘大小（15x15）
const CELL_SIZE = 40; // 每个格子的大小
const STONE_RADIUS = 18; // 棋子半径

// 棋子类型
enum StoneType {
    EMPTY = 0,
    BLACK = 1,
    WHITE = 2
}

// 游戏状态接口
interface GameState {
    board: StoneType[][];
    currentPlayer: StoneType;
    gameOver: boolean;
    winner: StoneType | null;
}

// 获取DOM元素
const canvas = document.getElementById('game-board') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;
const currentPlayerSpan = document.getElementById('current-player')!;
const restartBtn = document.getElementById('restart-btn')!;

// 初始化游戏状态
let gameState: GameState = {
    board: [],
    currentPlayer: StoneType.BLACK,
    gameOver: false,
    winner: null
};

/**
 * 初始化棋盘
 */
function initBoard(): void {
    gameState.board = Array.from({ length: BOARD_SIZE }, () =>
        Array.from({ length: BOARD_SIZE }, () => StoneType.EMPTY)
    );
    gameState.currentPlayer = StoneType.BLACK;
    gameState.gameOver = false;
    gameState.winner = null;
    updatePlayerDisplay();
}

/**
 * 绘制棋盘
 */
function drawBoard(): void {
    // 清空画布
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 绘制背景
    ctx.fillStyle = '#d4a574';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 绘制网格线
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 1;

    for (let i = 0; i < BOARD_SIZE; i++) {
        // 绘制横线
        ctx.beginPath();
        ctx.moveTo(CELL_SIZE, (i + 1) * CELL_SIZE);
        ctx.lineTo((BOARD_SIZE) * CELL_SIZE, (i + 1) * CELL_SIZE);
        ctx.stroke();

        // 绘制竖线
        ctx.beginPath();
        ctx.moveTo((i + 1) * CELL_SIZE, CELL_SIZE);
        ctx.lineTo((i + 1) * CELL_SIZE, (BOARD_SIZE) * CELL_SIZE);
        ctx.stroke();
    }

    // 绘制天元和星位
    const starPoints = [
        [3, 3], [3, 11], [7, 7], [11, 3], [11, 11]
    ];

    ctx.fillStyle = '#000';
    starPoints.forEach(([x, y]) => {
        ctx.beginPath();
        ctx.arc((x + 1) * CELL_SIZE, (y + 1) * CELL_SIZE, 4, 0, 2 * Math.PI);
        ctx.fill();
    });
}

/**
 * 绘制棋子
 */
function drawStones(): void {
    for (let row = 0; row < BOARD_SIZE; row++) {
        for (let col = 0; col < BOARD_SIZE; col++) {
            const stone = gameState.board[row][col];
            if (stone !== StoneType.EMPTY) {
                const x = (col + 1) * CELL_SIZE;
                const y = (row + 1) * CELL_SIZE;

                // 绘制棋子阴影
                ctx.beginPath();
                ctx.arc(x + 2, y + 2, STONE_RADIUS, 0, 2 * Math.PI);
                ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
                ctx.fill();

                // 绘制棋子
                ctx.beginPath();
                ctx.arc(x, y, STONE_RADIUS, 0, 2 * Math.PI);

                if (stone === StoneType.BLACK) {
                    const gradient = ctx.createRadialGradient(x - 5, y - 5, 0, x, y, STONE_RADIUS);
                    gradient.addColorStop(0, '#666');
                    gradient.addColorStop(1, '#000');
                    ctx.fillStyle = gradient;
                } else {
                    const gradient = ctx.createRadialGradient(x - 5, y - 5, 0, x, y, STONE_RADIUS);
                    gradient.addColorStop(0, '#fff');
                    gradient.addColorStop(1, '#ddd');
                    ctx.fillStyle = gradient;
                }

                ctx.fill();
                ctx.strokeStyle = stone === StoneType.BLACK ? '#000' : '#ccc';
                ctx.lineWidth = 1;
                ctx.stroke();
            }
        }
    }
}

/**
 * 渲染游戏画面
 */
function render(): void {
    drawBoard();
    drawStones();
}

/**
 * 处理鼠标点击事件
 */
function handleClick(event: MouseEvent): void {
    if (gameState.gameOver) return;

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // 计算最近的交叉点
    const col = Math.round(x / CELL_SIZE) - 1;
    const row = Math.round(y / CELL_SIZE) - 1;

    // 检查是否在有效范围内
    if (row < 0 || row >= BOARD_SIZE || col < 0 || col >= BOARD_SIZE) {
        return;
    }

    // 检查该位置是否已有棋子
    if (gameState.board[row][col] !== StoneType.EMPTY) {
        return;
    }

    // 落子
    gameState.board[row][col] = gameState.currentPlayer;
    render();

    // 检查胜负
    if (checkWin(row, col)) {
        gameState.gameOver = true;
        gameState.winner = gameState.currentPlayer;
        showWinner();
        return;
    }

    // 检查是否平局
    if (checkDraw()) {
        gameState.gameOver = true;
        alert('平局！');
        return;
    }

    // 切换玩家
    gameState.currentPlayer = gameState.currentPlayer === StoneType.BLACK
        ? StoneType.WHITE
        : StoneType.BLACK;

    updatePlayerDisplay();
}

/**
 * 检查是否获胜
 */
function checkWin(row: number, col: number): boolean {
    const directions = [
        { dx: 1, dy: 0 },  // 水平
        { dx: 0, dy: 1 },  // 垂直
        { dx: 1, dy: 1 },  // 主对角线
        { dx: 1, dy: -1 }  // 副对角线
    ];

    const currentStone = gameState.board[row][col];

    for (const { dx, dy } of directions) {
        let count = 1; // 包含当前落子

        // 正方向检查
        for (let i = 1; i < 5; i++) {
            const newRow = row + dy * i;
            const newCol = col + dx * i;

            if (
                newRow < 0 || newRow >= BOARD_SIZE ||
                newCol < 0 || newCol >= BOARD_SIZE ||
                gameState.board[newRow][newCol] !== currentStone
            ) {
                break;
            }
            count++;
        }

        // 反方向检查
        for (let i = 1; i < 5; i++) {
            const newRow = row - dy * i;
            const newCol = col - dx * i;

            if (
                newRow < 0 || newRow >= BOARD_SIZE ||
                newCol < 0 || newCol >= BOARD_SIZE ||
                gameState.board[newRow][newCol] !== currentStone
            ) {
                break;
            }
            count++;
        }

        if (count >= 5) {
            return true;
        }
    }

    return false;
}

/**
 * 检查是否平局
 */
function checkDraw(): boolean {
    for (let row = 0; row < BOARD_SIZE; row++) {
        for (let col = 0; col < BOARD_SIZE; col++) {
            if (gameState.board[row][col] === StoneType.EMPTY) {
                return false;
            }
        }
    }
    return true;
}

/**
 * 显示获胜者
 */
function showWinner(): void {
    const winner = gameState.winner === StoneType.BLACK ? '黑棋' : '白棋';
    setTimeout(() => {
        alert(`${winner}获胜！`);
    }, 100);
}

/**
 * 更新玩家显示
 */
function updatePlayerDisplay(): void {
    currentPlayerSpan.textContent = gameState.currentPlayer === StoneType.BLACK ? '黑棋' : '白棋';
    currentPlayerSpan.style.color = gameState.currentPlayer === StoneType.BLACK ? '#000' : '#888';
}

/**
 * 重新开始游戏
 */
function restartGame(): void {
    initBoard();
    render();
}

// 事件监听
canvas.addEventListener('click', handleClick);
restartBtn.addEventListener('click', restartGame);

// 初始化游戏
initBoard();
render();
