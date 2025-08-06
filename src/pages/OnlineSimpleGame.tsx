import { useState, useEffect } from 'react';
import { FaTimes, FaCircle, FaArrowLeft, FaUser, FaWifi, FaCrown } from 'react-icons/fa';
import { useNavigate } from 'react-router';

type Player = 'X' | 'O' | null;
type Board = Player[];
type GameStatus = 'waiting' | 'playing' | 'finished';

interface OnlineSimpleGameProps {
  opponentUsername?: string;
  playerChoice?: 'X' | 'O' | 'random';
}

const OnlineSimpleGame = ({ opponentUsername = 'Player2', playerChoice = 'random' }: OnlineSimpleGameProps) => {
  const navigate = useNavigate();
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<Player>('X');
  const [winner, setWinner] = useState<Player>(null);
  const [gameOver, setGameOver] = useState(false);
  const [gameStatus, setGameStatus] = useState<GameStatus>('waiting');
  const [myPlayer, setMyPlayer] = useState<'X' | 'O'>('X');
  const [isMyTurn, setIsMyTurn] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'disconnected'>('connecting');

  const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6] // Diagonals
  ];

  useEffect(() => {
    // Simulate connection
    setTimeout(() => {
      setConnectionStatus('connected');
      setGameStatus('playing');
      
      // Determine player assignment
      if (playerChoice === 'random') {
        const randomPlayer = Math.random() < 0.5 ? 'X' : 'O';
        setMyPlayer(randomPlayer);
        setIsMyTurn(randomPlayer === 'X');
      } else {
        setMyPlayer(playerChoice);
        setIsMyTurn(playerChoice === 'X');
      }
    }, 2000);
  }, [playerChoice]);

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
    if (board[index] || winner || gameOver || !isMyTurn || gameStatus !== 'playing') return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const newWinner = checkWinner(newBoard);
    if (newWinner) {
      setWinner(newWinner);
      setGameOver(true);
      setGameStatus('finished');
    } else if (checkDraw(newBoard)) {
      setGameOver(true);
      setGameStatus('finished');
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
      setIsMyTurn(!isMyTurn);
      
      // Simulate opponent move after delay
      if (isMyTurn) {
        setTimeout(() => {
          makeOpponentMove();
        }, 1000);
      }
    }
  };

  const makeOpponentMove = () => {
    const availableMoves = board.map((cell, index) => cell === null ? index : -1).filter(index => index !== -1);
    if (availableMoves.length > 0) {
      const randomMove = availableMoves[Math.floor(Math.random() * availableMoves.length)];
      const newBoard = [...board];
      newBoard[randomMove] = currentPlayer;
      setBoard(newBoard);

      const newWinner = checkWinner(newBoard);
      if (newWinner) {
        setWinner(newWinner);
        setGameOver(true);
        setGameStatus('finished');
      } else if (checkDraw(newBoard)) {
        setGameOver(true);
        setGameStatus('finished');
      } else {
        setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
        setIsMyTurn(true);
      }
    }
  };

  const getCellIcon = (value: Player) => {
    if (value === 'X') return <FaTimes className="text-red-500 text-4xl sm:text-5xl" />;
    if (value === 'O') return <FaCircle className="text-blue-500 text-4xl sm:text-5xl" />;
    return null;
  };

  const getStatusMessage = () => {
    if (gameStatus === 'waiting') return 'Connecting to opponent...';
    if (gameStatus === 'playing') {
      if (winner) return `${winner === myPlayer ? 'You win!' : 'Opponent wins!'}`;
      if (gameOver) return "It's a draw!";
      return isMyTurn ? 'Your turn!' : 'Opponent is thinking...';
    }
    if (gameStatus === 'finished') {
      if (winner) return `${winner === myPlayer ? 'You won!' : 'You lost!'}`;
      return "It's a draw!";
    }
    return 'Connecting...';
  };

  const getPlayerName = (player: 'X' | 'O') => {
    if (player === myPlayer) return 'You';
    return opponentUsername;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 shadow-2xl border border-white/20 w-full max-w-lg">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button 
            onClick={() => navigate('/online')} 
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20"
          >
            <FaArrowLeft />
            <span className="hidden sm:inline">Back to Online</span>
          </button>
          <div className="text-center">
            <h1 className="text-2xl font-bold text-white">Online Simple</h1>
            <div className="flex items-center justify-end gap-2 mt-1">
              <FaWifi className={`text-sm ${connectionStatus === 'connected' ? 'text-green-400' : 'text-yellow-400'}`} />
              <span className={`text-xs ${connectionStatus === 'connected' ? 'text-green-400' : 'text-yellow-400'}`}>
                {connectionStatus === 'connected' ? 'Connected' : 'Connecting...'}
              </span>
            </div>
          </div>
        </div>

        {/* Players Info */}
        <div className="flex justify-between mb-6 bg-white/10 rounded-2xl p-4">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <FaUser className="text-red-400" />
              <span className="text-2xl font-bold text-red-400">X</span>
            </div>
            <div className="text-white text-sm">{getPlayerName('X')}</div>
            {myPlayer === 'X' && <div className="text-green-400 text-xs">You</div>}
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <FaUser className="text-blue-400" />
              <span className="text-2xl font-bold text-blue-400">O</span>
            </div>
            <div className="text-white text-sm">{getPlayerName('O')}</div>
            {myPlayer === 'O' && <div className="text-green-400 text-xs">You</div>}
          </div>
        </div>

        {/* Status */}
        <div className="text-center mb-6">
          <p className="text-white/80 text-lg">{getStatusMessage()}</p>
          {gameStatus === 'playing' && !isMyTurn && (
            <div className="flex items-center justify-center gap-2 mt-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              <span className="text-white/60 text-sm">Waiting for opponent...</span>
            </div>
          )}
        </div>

        {/* Game Board */}
        <div className="grid grid-cols-3 gap-4 mb-6 max-w-md mx-auto">
          {board.map((cell, index) => (
            <button
              key={index}
              onClick={() => handleCellClick(index)}
              disabled={cell !== null || winner !== null || gameOver || !isMyTurn || gameStatus !== 'playing'}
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
                ${isMyTurn && gameStatus === 'playing' ? 'ring-2 ring-green-400/50' : ''}
              `}
            >
              {getCellIcon(cell)}
            </button>
          ))}
        </div>

        {/* Game Result */}
        {gameStatus === 'finished' && (
          <div className="text-center mb-6">
            <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-2xl p-4 border border-yellow-400/30">
              <div className="flex items-center justify-center gap-2 mb-2">
                <FaCrown className="text-yellow-400 text-2xl" />
                <span className="text-yellow-400 font-bold text-xl">
                  {winner ? (winner === myPlayer ? 'You Won!' : 'You Lost!') : "It's a Draw!"}
                </span>
              </div>
              <p className="text-white/80 text-sm">
                {winner ? `${winner === myPlayer ? 'Congratulations!' : 'Better luck next time!'}` : 'Great game!'}
              </p>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={() => navigate('/online')}
            className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2"
          >
            <FaUser />
            Find New Opponent
          </button>
        </div>

        {/* Game Instructions */}
        <div className="mt-6 text-center text-white/60 text-sm">
          <p>Play against {opponentUsername} in real-time!</p>
          <p className="mt-1">You are playing as {myPlayer}</p>
        </div>
      </div>
    </div>
  );
};

export default OnlineSimpleGame; 