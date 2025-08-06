import { useState } from 'react';
import { FaTimes, FaCircle, FaPlay, FaRedo, FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router';
import GameOverPopup from '../components/GameOverPopup';

type Player = 'X' | 'O' | null;
type SubBoard = Player[];
type MainBoard = SubBoard[];
type GameState = {
  mainBoard: MainBoard;
  currentPlayer: Player;
  activeBoard: number | null;
  winner: Player;
  gameOver: boolean;
  score: { X: number; O: number };
};

const UltimateGame = () => {
  const navigate = useNavigate();
  const [gameState, setGameState] = useState<GameState>({
    mainBoard: Array(9).fill(null).map(() => Array(9).fill(null)),
    currentPlayer: 'X',
    activeBoard: null,
    winner: null,
    gameOver: false,
    score: { X: 0, O: 0 }
  });
  const [showGameOverPopup, setShowGameOverPopup] = useState(false);

  const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6] // Diagonals
  ];

  const checkSubBoardWinner = (subBoard: SubBoard): Player => {
    for (const combination of winningCombinations) {
      const [a, b, c] = combination;
      if (subBoard[a] && subBoard[a] === subBoard[b] && subBoard[a] === subBoard[c]) {
        return subBoard[a];
      }
    }
    return null;
  };

  const checkMainBoardWinner = (mainBoard: MainBoard): Player => {
    const subBoardWinners = mainBoard.map(subBoard => checkSubBoardWinner(subBoard));
    
    for (const combination of winningCombinations) {
      const [a, b, c] = combination;
      if (subBoardWinners[a] && subBoardWinners[a] === subBoardWinners[b] && subBoardWinners[a] === subBoardWinners[c]) {
        return subBoardWinners[a];
      }
    }
    return null;
  };

  const isSubBoardFull = (subBoard: SubBoard): boolean => {
    return subBoard.every(cell => cell !== null);
  };

  const isMainBoardFull = (mainBoard: MainBoard): boolean => {
    return mainBoard.every(subBoard => isSubBoardFull(subBoard) || checkSubBoardWinner(subBoard));
  };

  const getAvailableMoves = (mainBoard: MainBoard, activeBoard: number | null): { boardIndex: number; cellIndex: number }[] => {
    const moves: { boardIndex: number; cellIndex: number }[] = [];
    
    if (activeBoard !== null) {
      // If active board is specified, only check that board
      const subBoard = mainBoard[activeBoard];
      if (!checkSubBoardWinner(subBoard) && !isSubBoardFull(subBoard)) {
        for (let i = 0; i < 9; i++) {
          if (subBoard[i] === null) {
            moves.push({ boardIndex: activeBoard, cellIndex: i });
          }
        }
      }
    } else {
      // If no active board, check all available boards
      for (let boardIndex = 0; boardIndex < 9; boardIndex++) {
        const subBoard = mainBoard[boardIndex];
        if (!checkSubBoardWinner(subBoard) && !isSubBoardFull(subBoard)) {
          for (let cellIndex = 0; cellIndex < 9; cellIndex++) {
            if (subBoard[cellIndex] === null) {
              moves.push({ boardIndex, cellIndex });
            }
          }
        }
      }
    }
    
    return moves;
  };

  const handleCellClick = (boardIndex: number, cellIndex: number) => {
    if (gameState.gameOver || gameState.winner) return;
    
    // Check if this move is valid
    const validMoves = getAvailableMoves(gameState.mainBoard, gameState.activeBoard);
    const isValidMove = validMoves.some(move => move.boardIndex === boardIndex && move.cellIndex === cellIndex);
    
    if (!isValidMove) return;

    const newMainBoard = gameState.mainBoard.map((subBoard, index) => 
      index === boardIndex 
        ? subBoard.map((cell, cellIdx) => cellIdx === cellIndex ? gameState.currentPlayer : cell)
        : subBoard
    );

    
    // Determine next active board
    let nextActiveBoard: number | null = null;
    if (!checkSubBoardWinner(newMainBoard[cellIndex]) && !isSubBoardFull(newMainBoard[cellIndex])) {
      nextActiveBoard = cellIndex;
    }

    // Check if the main board is won
    const mainBoardWinner = checkMainBoardWinner(newMainBoard);
    
    // Check if game is over
    const isGameOver = mainBoardWinner !== null || isMainBoardFull(newMainBoard);

    setGameState(prev => ({
      ...prev,
      mainBoard: newMainBoard,
      currentPlayer: prev.currentPlayer === 'X' ? 'O' : 'X',
      activeBoard: nextActiveBoard,
      winner: mainBoardWinner,
      gameOver: isGameOver,
      score: mainBoardWinner ? { ...prev.score, [mainBoardWinner]: prev.score[mainBoardWinner] + 1 } : prev.score
    }));

    if (isGameOver) {
      setShowGameOverPopup(true);
    }
  };

  const resetGame = () => {
    setGameState({
      mainBoard: Array(9).fill(null).map(() => Array(9).fill(null)),
      currentPlayer: 'X',
      activeBoard: null,
      winner: null,
      gameOver: false,
      score: gameState.score
    });
    setShowGameOverPopup(false);
  };

  const resetScore = () => {
    setGameState(prev => ({
      ...prev,
      mainBoard: Array(9).fill(null).map(() => Array(9).fill(null)),
      currentPlayer: 'X',
      activeBoard: null,
      winner: null,
      gameOver: false,
      score: { X: 0, O: 0 }
    }));
    setShowGameOverPopup(false);
  };

  const getCellIcon = (value: Player) => {
    if (value === 'X') return <FaTimes className="text-blue-500 text-xs sm:text-sm" />;
    if (value === 'O') return <FaCircle className="text-red-500 text-xs sm:text-sm" />;
    return null;
  };

  const getSubBoardIcon = (winner: Player) => {
    if (winner === 'X') return <FaTimes className="text-blue-500 text-2xl sm:text-3xl" />;
    if (winner === 'O') return <FaCircle className="text-red-500 text-2xl sm:text-3xl" />;
    return null;
  };

  const getStatusMessage = () => {
    if (gameState.winner) return `Player ${gameState.winner} wins!`;
    if (gameState.gameOver) return "It's a draw!";
    if (gameState.activeBoard !== null) {
      return `Player ${gameState.currentPlayer}'s turn - Board ${gameState.activeBoard + 1}`;
    }
    return `Player ${gameState.currentPlayer}'s turn - Choose any board`;
  };

  const isBoardActive = (boardIndex: number): boolean => {
    return gameState.activeBoard === null || gameState.activeBoard === boardIndex;
  };

  const isBoardWon = (boardIndex: number): boolean => {
    return checkSubBoardWinner(gameState.mainBoard[boardIndex]) !== null;
  };

  const isBoardFull = (boardIndex: number): boolean => {
    return isSubBoardFull(gameState.mainBoard[boardIndex]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 shadow-2xl border border-white/20 w-full max-w-4xl">
        {/* Header with Back Button */}
        <div className="flex items-center justify-between mb-6">
          <button 
            onClick={() => navigate('/')} 
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20"
          >
            <FaArrowLeft />
            <span className="hidden sm:inline">Back to Menu</span>
          </button>
          <div className="text-center">
            <h1 className="text-2xl font-bold text-white">Ultimate</h1>
            <p className="text-white/60 text-sm">Win 3 sub-boards in a row!</p>
          </div>
        </div>

        {/* Status */}
        <div className="text-center mb-6">
          <p className="text-white/80 text-lg">{getStatusMessage()}</p>
        </div>

        {/* Score Board */}
        <div className="flex justify-between mb-6 bg-white/10 rounded-2xl p-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400">X</div>
            <div className="text-white text-xl">{gameState.score.X}</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-400">O</div>
            <div className="text-white text-xl">{gameState.score.O}</div>
          </div>
        </div>

        {/* Main Game Board */}
        <div className="grid grid-cols-3 gap-1 mb-6 max-w-2xl mx-auto">
          {gameState.mainBoard.map((subBoard, boardIndex) => (
            <div
              key={boardIndex}
              className={`
                aspect-square border-2 rounded-xl p-1 transition-all duration-200
                ${isBoardActive(boardIndex) && !isBoardWon(boardIndex) && !isBoardFull(boardIndex)
                  ? 'border-yellow-400 bg-yellow-400/20'
                  : isBoardWon(boardIndex)
                  ? 'border-gray-400 bg-gray-400/20'
                  : 'border-white/30 bg-white/5'
                }
              `}
            >
              {isBoardWon(boardIndex) ? (
                <div className="w-full h-full flex items-center justify-center">
                  {getSubBoardIcon(checkSubBoardWinner(subBoard))}
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-1 w-full h-full">
                  {subBoard.map((cell, cellIndex) => (
                    <button
                      key={cellIndex}
                      onClick={() => handleCellClick(boardIndex, cellIndex)}
                      disabled={!isBoardActive(boardIndex) || cell !== null || gameState.gameOver || gameState.winner !== null}
                      className={`
                        aspect-square bg-white/10 hover:bg-white/20 
                        rounded flex items-center justify-center
                        transition-all duration-200 transform hover:scale-105
                        disabled:cursor-not-allowed disabled:hover:bg-white/10
                        ${cell ? 'bg-white/20' : ''}
                      `}
                    >
                      {getCellIcon(cell)}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={resetGame}
            className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <FaPlay className="text-sm" />
            <span className="hidden sm:inline">New Game</span>
            <span className="sm:hidden">New</span>
          </button>
          <button
            onClick={resetScore}
            className="flex-1 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <FaRedo className="text-sm" />
            <span className="hidden sm:inline">Reset Score</span>
            <span className="sm:hidden">Reset</span>
          </button>
        </div>

        {/* Game Instructions */}
        <div className="mt-6 text-center text-white/60 text-sm">
          <p>Win 3 sub-boards in a row to win the game!</p>
          <p className="mt-1">Your move determines which board your opponent must play next.</p>
        </div>
      </div>

      {/* Game Over Popup */}
      <GameOverPopup
        isOpen={showGameOverPopup}
        onClose={() => setShowGameOverPopup(false)}
        winner={gameState.winner}
        isDraw={gameState.gameOver && !gameState.winner}
        onNewGame={resetGame}
        onResetScore={resetScore}
        onGoHome={() => navigate('/')}
        player1Name="Player X"
        player2Name="Player O"
        gameMode="Ultimate Mode"
      />
    </div>
  );
};

export default UltimateGame; 