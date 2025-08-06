import { useState, useEffect } from 'react';
import { FaTimes, FaCircle, FaRedo, FaArrowLeft, FaRobot, FaBrain, FaPlay, FaPause, FaUser } from 'react-icons/fa';
import { useNavigate } from 'react-router';
import GameOverPopup from '../components/GameOverPopup';

type Player = 'X' | 'O' | null;
type Board = Player[];
type AIType = 'aggressive' | 'defensive' | 'random' | 'smart';

const AIGame = () => {
  const navigate = useNavigate();
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<'X' | 'O'>('X');
  const [winner, setWinner] = useState<Player>(null);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState({ X: 0, O: 0 });
  const [isPlaying, setIsPlaying] = useState(false);
  const [aiType, setAiType] = useState<AIType>('smart');
  const [humanPlayer, setHumanPlayer] = useState<'X' | 'O'>('X');
  const [moveDelay, setMoveDelay] = useState(1000);
  const [showSettings, setShowSettings] = useState(false);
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

  const getAvailableMoves = (board: Board): number[] => {
    return board.map((cell, index) => cell === null ? index : -1).filter(index => index !== -1);
  };

  const evaluateBoard = (board: Board): number => {
    const winner = checkWinner(board);
    if (winner === 'O') return 10;
    if (winner === 'X') return -10;
    return 0;
  };

  const minimax = (board: Board, depth: number, isMaximizing: boolean, alpha: number, beta: number): number => {
    const score = evaluateBoard(board);
    
    if (score === 10) return score - depth;
    if (score === -10) return score + depth;
    if (getAvailableMoves(board).length === 0) return 0;

    if (isMaximizing) {
      let best = -1000;
      for (const move of getAvailableMoves(board)) {
        const newBoard = [...board];
        newBoard[move] = 'O';
        best = Math.max(best, minimax(newBoard, depth + 1, false, alpha, beta));
        alpha = Math.max(alpha, best);
        if (beta <= alpha) break;
      }
      return best;
    } else {
      let best = 1000;
      for (const move of getAvailableMoves(board)) {
        const newBoard = [...board];
        newBoard[move] = 'X';
        best = Math.min(best, minimax(newBoard, depth + 1, true, alpha, beta));
        beta = Math.min(beta, best);
        if (beta <= alpha) break;
      }
      return best;
    }
  };

  const getBestMove = (board: Board, player: 'X' | 'O'): number => {
    const availableMoves = getAvailableMoves(board);
    let bestMove = -1;
    let bestValue = player === 'O' ? -1000 : 1000;

    for (const move of availableMoves) {
      const newBoard = [...board];
      newBoard[move] = player;
      const moveValue = minimax(newBoard, 0, player === 'O', -1000, 1000);
      
      if (player === 'O' && moveValue > bestValue) {
        bestValue = moveValue;
        bestMove = move;
      } else if (player === 'X' && moveValue < bestValue) {
        bestValue = moveValue;
        bestMove = move;
      }
    }

    return bestMove;
  };

  const getRandomMove = (board: Board): number => {
    const availableMoves = getAvailableMoves(board);
    return availableMoves[Math.floor(Math.random() * availableMoves.length)];
  };

  const getAggressiveMove = (board: Board, player: 'X' | 'O'): number => {
    const availableMoves = getAvailableMoves(board);
    
    // Always try to win first
    for (const move of availableMoves) {
      const newBoard = [...board];
      newBoard[move] = player;
      if (checkWinner(newBoard) === player) {
        return move;
      }
    }

    // Then try to block opponent
    const opponent = player === 'X' ? 'O' : 'X';
    for (const move of availableMoves) {
      const newBoard = [...board];
      newBoard[move] = opponent;
      if (checkWinner(newBoard) === opponent) {
        return move;
      }
    }

    // Prefer center and corners
    const center = 4;
    if (availableMoves.includes(center)) return center;

    const corners = [0, 2, 6, 8];
    for (const corner of corners) {
      if (availableMoves.includes(corner)) return corner;
    }

    return getRandomMove(board);
  };

  const getDefensiveMove = (board: Board, player: 'X' | 'O'): number => {
    const availableMoves = getAvailableMoves(board);
    
    // Block opponent first
    const opponent = player === 'X' ? 'O' : 'X';
    for (const move of availableMoves) {
      const newBoard = [...board];
      newBoard[move] = opponent;
      if (checkWinner(newBoard) === opponent) {
        return move;
      }
    }

    // Then try to win
    for (const move of availableMoves) {
      const newBoard = [...board];
      newBoard[move] = player;
      if (checkWinner(newBoard) === player) {
        return move;
      }
    }

    // Prefer edges over corners
    const edges = [1, 3, 5, 7];
    for (const edge of edges) {
      if (availableMoves.includes(edge)) return edge;
    }

    return getRandomMove(board);
  };

  const getAIMove = (board: Board, player: 'X' | 'O'): number => {
    console.log('getAIMove called:', { aiType, player });
    const availableMoves = getAvailableMoves(board);
    console.log('Available moves:', availableMoves);
    
    if (availableMoves.length === 0) {
      console.log('No available moves');
      return -1;
    }
    
    let move: number;
    switch (aiType) {
      case 'aggressive':
        move = getAggressiveMove(board, player);
        break;
      case 'defensive':
        move = getDefensiveMove(board, player);
        break;
      case 'random':
        move = getRandomMove(board);
        break;
      case 'smart':
        move = getBestMove(board, player);
        break;
      default:
        move = getRandomMove(board);
    }
    
    console.log('AI chose move:', move);
    return move;
  };

  const makeAIMove = () => {
    console.log('makeAIMove called:', { isPlaying, winner, gameOver, currentPlayer, humanPlayer });
    if (isPlaying && !winner && !gameOver && currentPlayer !== humanPlayer) {
      const aiMove = getAIMove(board, currentPlayer);
      console.log('AI move:', aiMove);
      if (aiMove !== -1) {
        // Directly update the board instead of calling handleCellClick
        const newBoard = [...board];
        newBoard[aiMove] = currentPlayer;
        setBoard(newBoard);

        const newWinner = checkWinner(newBoard);
        if (newWinner) {
          setWinner(newWinner);
          setScore(prev => ({ ...prev, [newWinner]: prev[newWinner] + 1 }));
          setGameOver(true);
          setIsPlaying(false);
          setShowGameOverPopup(true);
        } else if (checkDraw(newBoard)) {
          setGameOver(true);
          setIsPlaying(false);
          setShowGameOverPopup(true);
        } else {
          setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
        }
      }
    }
  };

  useEffect(() => {
    console.log('useEffect triggered:', { isPlaying, winner, gameOver, currentPlayer, humanPlayer });
    if (isPlaying && !winner && !gameOver && currentPlayer !== humanPlayer) {
      console.log('Setting AI timer');
      const timer = setTimeout(() => {
        makeAIMove();
      }, moveDelay);
      return () => clearTimeout(timer);
    }
  }, [isPlaying, currentPlayer, humanPlayer, moveDelay, board]);

  const handleCellClick = (index: number) => {
    if (board[index] || winner || gameOver || !isPlaying || currentPlayer !== humanPlayer) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const newWinner = checkWinner(newBoard);
    if (newWinner) {
      setWinner(newWinner);
      setScore(prev => ({ ...prev, [newWinner]: prev[newWinner] + 1 }));
      setGameOver(true);
      setIsPlaying(false);
      setShowGameOverPopup(true);
    } else if (checkDraw(newBoard)) {
      setGameOver(true);
      setIsPlaying(false);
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
    setIsPlaying(false);
    setShowGameOverPopup(false);
  };

  const resetScore = () => {
    setScore({ X: 0, O: 0 });
    resetGame();
    setShowGameOverPopup(false);
  };

  const startGame = () => {
    resetGame();
    setIsPlaying(true);
    // If human player is O, AI should go first
    if (humanPlayer === 'O') {
      setCurrentPlayer('X'); // AI goes first
      // Trigger AI move after a short delay
      setTimeout(() => {
        makeAIMove();
      }, 500);
    }
  };

  const getCellIcon = (value: Player) => {
    if (value === 'X') return <FaTimes className="text-red-500 text-3xl sm:text-4xl" />;
    if (value === 'O') return <FaCircle className="text-blue-500 text-3xl sm:text-4xl" />;
    return null;
  };

  const getStatusMessage = () => {
    if (winner) {
      return winner === humanPlayer ? 'You win!' : 'AI wins!';
    }
    if (gameOver) return "It's a draw!";
    if (!isPlaying) {
      return 'Click Start to play against AI!';
    }
    return currentPlayer === humanPlayer ? 'Your turn!' : 'AI is thinking...';
  };

  const getAITypeName = (type: AIType) => {
    switch (type) {
      case 'aggressive': return 'Aggressive';
      case 'defensive': return 'Defensive';
      case 'random': return 'Random';
      case 'smart': return 'Smart';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20 max-w-md w-full">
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
            <h1 className="text-2xl font-bold text-white">AI Mode</h1>
            <p className="text-white/60 text-sm">Play against AI!</p>
          </div>
        </div>

        {/* AI Settings */}
        <div className="mb-6 bg-white/10 rounded-2xl p-4">
          <div className="flex items-center justify-between ">
            <span className="text-white/80">AI Settings:</span>
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="px-3 py-1 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm transition-colors"
            >
              {showSettings ? 'Hide' : 'Show'}
            </button>
          </div>
          
          {showSettings && (
            <div className="space-y-4">
              <div>
                <label className="text-white/80 text-sm">You Play As:</label>
                <select
                  value={humanPlayer}
                  onChange={(e) => setHumanPlayer(e.target.value as 'X' | 'O')}
                  className="w-full mt-1 p-2 bg-white/10 text-white rounded-lg border border-white/20"
                >
                  <option value="X">X (Red)</option>
                  <option value="O">O (Blue)</option>
                </select>
              </div>
              <div>
                <label className="text-white/80 text-sm">AI Difficulty:</label>
                <select
                  value={aiType}
                  onChange={(e) => setAiType(e.target.value as AIType)}
                  className="w-full mt-1 p-2 bg-white/10 text-white rounded-lg border border-white/20"
                >
                  <option value="aggressive">Aggressive</option>
                  <option value="defensive">Defensive</option>
                  <option value="random">Random</option>
                  <option value="smart">Smart</option>
                </select>
              </div>
              <div>
                <label className="text-white/80 text-sm">Move Delay (ms):</label>
                <input
                  type="range"
                  min="500"
                  max="3000"
                  step="500"
                  value={moveDelay}
                  onChange={(e) => setMoveDelay(Number(e.target.value))}
                  className="w-full mt-1"
                />
                <span className="text-white/60 text-xs">{moveDelay}ms</span>
              </div>
            </div>
          )}
        </div>

        {/* Status */}
        <div className="text-center mb-6">
          <p className="text-white/80 text-lg">{getStatusMessage()}</p>
          {isPlaying && (
            <div className="flex items-center justify-center gap-2 mt-2">
              <FaBrain className="text-purple-400 animate-pulse" />
              <span className="text-purple-400 text-sm">AI thinking...</span>
            </div>
          )}
        </div>

        {/* Score Board */}
        <div className="flex justify-between mb-6 bg-white/10 rounded-2xl p-4">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              {humanPlayer === 'X' ? (
                <FaUser className="text-red-400" />
              ) : (
                <FaRobot className="text-red-400" />
              )}
              <span className="text-2xl font-bold text-red-400">
                {humanPlayer === 'X' ? 'You' : 'AI X'}
              </span>
            </div>
            <div className="text-white text-xl">{score.X}</div>
            <div className="text-white/60 text-xs">
              {humanPlayer === 'X' ? 'Human' : getAITypeName(aiType)}
            </div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              {humanPlayer === 'O' ? (
                <FaUser className="text-blue-400" />
              ) : (
                <FaRobot className="text-blue-400" />
              )}
              <span className="text-2xl font-bold text-blue-400">
                {humanPlayer === 'O' ? 'You' : 'AI O'}
              </span>
            </div>
            <div className="text-white text-xl">{score.O}</div>
            <div className="text-white/60 text-xs">
              {humanPlayer === 'O' ? 'Human' : getAITypeName(aiType)}
            </div>
          </div>
        </div>

        {/* Game Board */}
        <div className="grid grid-cols-3 gap-4 mb-6 max-w-md mx-auto">
          {board.map((cell, index) => (
            <button
              key={index}
              onClick={() => handleCellClick(index)}
              disabled={cell !== null || winner !== null || gameOver || !isPlaying || currentPlayer !== humanPlayer}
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
            onClick={isPlaying ? () => setIsPlaying(false) : startGame}
            className={`flex-1 py-4 px-6 rounded-2xl font-semibold text-white transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2 whitespace-nowrap ${
              isPlaying 
                ? 'bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600'
                : 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600'
            }`}
          >
            {isPlaying ? <FaPause className="text-sm" /> : <FaPlay className="text-sm" />}
            {isPlaying ? (
              <span className="hidden sm:inline">Pause</span>
            ) : (
              <span className="hidden sm:inline">Start Battle</span>
            )}
            <span className="sm:hidden">{isPlaying ? 'Pause' : 'Start'}</span>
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
          <p>Play against AI with different difficulty levels!</p>
          <p className="mt-1">Choose your player and AI strategy to start!</p>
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
        player1Name={humanPlayer === 'X' ? 'You' : 'AI X'}
        player2Name={humanPlayer === 'O' ? 'You' : 'AI O'}
        gameMode="AI Mode"
      />
    </div>
  );
};

export default AIGame; 