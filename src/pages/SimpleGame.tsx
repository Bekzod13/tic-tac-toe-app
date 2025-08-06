import { useState } from 'react';
import { FaTimes, FaCircle, FaPlay, FaRedo, FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router';
import GameOverPopup from '../components/GameOverPopup';

type Player = 'X' | 'O' | null;
type Board = Player[];

const SimpleGame = () => {
  const navigate = useNavigate();
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<'X' | 'O'>('X');
  const [winner, setWinner] = useState<Player>(null);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState({ X: 0, O: 0 });
  const [showGameOverPopup, setShowGameOverPopup] = useState(false);

  const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6] // Diagonals
  ];

  const checkWinner = (board: Board): Player => {
    for (const combination of winningCombinations) {
      const [a, b, c] = combination;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }
    return null;
  };

  const checkDraw = (board: Board): boolean => {
    return board.every(cell => cell !== null);
  };

  const handleCellClick = (index: number) => {
    if (board[index] || winner || gameOver) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const newWinner = checkWinner(newBoard);
    if (newWinner) {
      setWinner(newWinner);
      setScore(prev => ({ ...prev, [newWinner]: prev[newWinner] + 1 }));
      setGameOver(true);
      setShowGameOverPopup(true);
    } else if (checkDraw(newBoard)) {
      setGameOver(true);
      setShowGameOverPopup(true);
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
    setGameOver(false);
    setShowGameOverPopup(false);
  };

  const resetScore = () => {
    setScore({ X: 0, O: 0 });
    resetGame();
  };

  const getCellIcon = (value: Player) => {
    if (value === 'X') return <FaTimes className="text-red-500 text-4xl sm:text-5xl" />;
    if (value === 'O') return <FaCircle className="text-blue-500 text-4xl sm:text-5xl" />;
    return null;
  };

  const getStatusMessage = () => {
    if (winner) return `Player ${winner} wins!`;
    if (gameOver) return "It's a draw!";
    return `Player ${currentPlayer}'s turn`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 shadow-2xl border border-white/20 w-full max-w-lg">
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
            <h1 className="text-2xl font-bold text-white">Simple Mode</h1>
          </div>
        </div>

        {/* Status */}
        <div className="text-center mb-6">
          <p className="text-white/80 text-lg">{getStatusMessage()}</p>
        </div>

        {/* Score Board */}
        <div className="flex justify-between mb-6 bg-white/10 rounded-2xl p-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-red-400">X</div>
            <div className="text-white text-xl">{score.X}</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400">O</div>
            <div className="text-white text-xl">{score.O}</div>
          </div>
        </div>

        {/* Game Board - Made Larger */}
        <div className="grid grid-cols-3 gap-4 mb-6 max-w-md mx-auto">
          {board.map((cell, index) => (
            <button
              key={index}
              onClick={() => handleCellClick(index)}
              disabled={cell !== null || winner !== null || gameOver}
              className={`
                aspect-square bg-white/10 hover:bg-white/20 
                rounded-2xl flex items-center justify-center
                transition-all duration-200 transform hover:scale-105
                disabled:cursor-not-allowed disabled:hover:bg-white/10
                min-h-[80px] sm:min-h-[100px]
                ${cell ? 'bg-white/20' : ''}
                ${winner && winningCombinations.some(combo => 
                  combo.includes(index) && combo.every(i => board[i] === winner)
                ) ? 'bg-green-400/30 animate-pulse' : ''}
              `}
            >
              {getCellIcon(cell)}
            </button>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={resetGame}
            className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2 whitespace-nowrap"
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
          <p>Tap on any empty cell to make your move</p>
          <p className="mt-1">First to get 3 in a row wins!</p>
        </div>
      </div>

      {/* Game Over Popup */}
      <GameOverPopup
        isOpen={showGameOverPopup}
        onClose={() => setShowGameOverPopup(false)}
        winner={winner}
        isDraw={gameOver && !winner}
        onNewGame={resetGame}
        onResetScore={resetScore}
        onGoHome={() => navigate('/')}
        player1Name="Player X"
        player2Name="Player O"
        gameMode="Simple Mode"
      />
    </div>
  );
};

export default SimpleGame; 