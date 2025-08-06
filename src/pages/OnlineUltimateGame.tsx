import { useState, useEffect } from 'react';
import { FaTimes, FaCircle, FaArrowLeft, FaUser, FaWifi, FaCrown } from 'react-icons/fa';
import { useNavigate } from 'react-router';

type Player = 'X' | 'O' | null;
type SubBoard = Player[];
type MainBoard = SubBoard[];
type GameStatus = 'waiting' | 'playing' | 'finished';

interface OnlineUltimateGameProps {
  opponentUsername?: string;
  playerChoice?: 'X' | 'O' | 'random';
}

const OnlineUltimateGame = ({ opponentUsername = 'Player2', playerChoice = 'random' }: OnlineUltimateGameProps) => {
  const navigate = useNavigate();
  const [mainBoard, setMainBoard] = useState<MainBoard>(Array(9).fill(null).map(() => Array(9).fill(null)));
  const [currentPlayer, setCurrentPlayer] = useState<Player>('X');
  const [activeBoard, setActiveBoard] = useState<number | null>(null);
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

  const checkSubBoardWinner = (subBoard: SubBoard): Player => {
    for (const combination of winningCombinations) {
      const [a, b, c] = combination;
      if (subBoard[a] && subBoard[a] === subBoard[b] && subBoard[a] === subBoard[c]) {
        return subBoard[a];
      }
    }
    return null;
  };

  const checkMainBoardWinner = (board: MainBoard): Player => {
    const mainBoardState = board.map(subBoard => checkSubBoardWinner(subBoard));
    for (const combination of winningCombinations) {
      const [a, b, c] = combination;
      if (mainBoardState[a] && mainBoardState[a] === mainBoardState[b] && mainBoardState[a] === mainBoardState[c]) {
        return mainBoardState[a];
      }
    }
    return null;
  };

  const isSubBoardFull = (subBoard: SubBoard): boolean => {
    return subBoard.every(cell => cell !== null);
  };

  const isMainBoardFull = (board: MainBoard): boolean => {
    return board.every(subBoard => isSubBoardFull(subBoard));
  };

  const getAvailableMoves = (board: MainBoard, activeBoard: number | null): { boardIndex: number; cellIndex: number }[] => {
    const moves: { boardIndex: number; cellIndex: number }[] = [];
    
    if (activeBoard !== null) {
      // If there's an active board, only check that board
      if (!checkSubBoardWinner(board[activeBoard]) && !isSubBoardFull(board[activeBoard])) {
        for (let i = 0; i < 9; i++) {
          if (board[activeBoard][i] === null) {
            moves.push({ boardIndex: activeBoard, cellIndex: i });
          }
        }
      }
    } else {
      // If no active board, check all boards
      for (let boardIndex = 0; boardIndex < 9; boardIndex++) {
        if (!checkSubBoardWinner(board[boardIndex]) && !isSubBoardFull(board[boardIndex])) {
          for (let cellIndex = 0; cellIndex < 9; cellIndex++) {
            if (board[boardIndex][cellIndex] === null) {
              moves.push({ boardIndex, cellIndex });
            }
          }
        }
      }
    }
    
    return moves;
  };

  const handleCellClick = (boardIndex: number, cellIndex: number) => {
    if (gameOver || winner || !isMyTurn || gameStatus !== 'playing') return;
    
    // Check if this move is valid
    const validMoves = getAvailableMoves(mainBoard, activeBoard);
    const isValidMove = validMoves.some(move => move.boardIndex === boardIndex && move.cellIndex === cellIndex);
    
    if (!isValidMove) return;

    const newMainBoard = mainBoard.map((subBoard, index) => 
      index === boardIndex 
        ? subBoard.map((cell, cellIdx) => cellIdx === cellIndex ? currentPlayer : cell)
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

    setMainBoard(newMainBoard);
    setActiveBoard(nextActiveBoard);
    setWinner(mainBoardWinner);
    setGameOver(isGameOver);
    setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    setIsMyTurn(!isMyTurn);

    if (isGameOver) {
      setGameStatus('finished');
    } else {
      // Simulate opponent move after delay
      setTimeout(() => {
        makeOpponentMove();
      }, 1000);
    }
  };

  const makeOpponentMove = () => {
    const validMoves = getAvailableMoves(mainBoard, activeBoard);
    if (validMoves.length > 0) {
      const randomMove = validMoves[Math.floor(Math.random() * validMoves.length)];
      const { boardIndex, cellIndex } = randomMove;

      const newMainBoard = mainBoard.map((subBoard, index) => 
        index === boardIndex 
          ? subBoard.map((cell, cellIdx) => cellIdx === cellIndex ? currentPlayer : cell)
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

      setMainBoard(newMainBoard);
      setActiveBoard(nextActiveBoard);
      setWinner(mainBoardWinner);
      setGameOver(isGameOver);
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
      setIsMyTurn(true);

      if (isGameOver) {
        setGameStatus('finished');
      }
    }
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
    if (gameStatus === 'waiting') return 'Connecting to opponent...';
    if (gameStatus === 'playing') {
      if (winner) return `${winner === myPlayer ? 'You win!' : 'Opponent wins!'}`;
      if (gameOver) return "It's a draw!";
      if (activeBoard !== null) {
        return `Player ${currentPlayer}'s turn - Board ${activeBoard + 1}`;
      }
      return `Player ${currentPlayer}'s turn - Choose any board`;
    }
    if (gameStatus === 'finished') {
      if (winner) return `${winner === myPlayer ? 'You won!' : 'You lost!'}`;
      return "It's a draw!";
    }
    return 'Connecting...';
  };

  const isBoardActive = (boardIndex: number): boolean => {
    return activeBoard === null || activeBoard === boardIndex;
  };

  const isBoardWon = (boardIndex: number): boolean => {
    return checkSubBoardWinner(mainBoard[boardIndex]) !== null;
  };

  const isBoardFull = (boardIndex: number): boolean => {
    return isSubBoardFull(mainBoard[boardIndex]);
  };

  const getPlayerName = (player: 'X' | 'O') => {
    if (player === myPlayer) return 'You';
    return opponentUsername;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 shadow-2xl border border-white/20 w-full max-w-4xl">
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
            <h1 className="text-2xl font-bold text-white">Online Ultimate</h1>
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
              <FaUser className="text-blue-400" />
              <span className="text-2xl font-bold text-blue-400">X</span>
            </div>
            <div className="text-white text-sm">{getPlayerName('X')}</div>
            {myPlayer === 'X' && <div className="text-green-400 text-xs">You</div>}
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <FaUser className="text-red-400" />
              <span className="text-2xl font-bold text-red-400">O</span>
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

        {/* Main Game Board */}
        <div className="grid grid-cols-3 gap-1 mb-6 max-w-2xl mx-auto">
          {mainBoard.map((subBoard, boardIndex) => (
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
                ${isMyTurn && gameStatus === 'playing' ? 'ring-2 ring-green-400/50' : ''}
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
                      disabled={!isBoardActive(boardIndex) || cell !== null || gameOver || winner !== null || !isMyTurn || gameStatus !== 'playing'}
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
          <p>Win 3 sub-boards in a row to win the game!</p>
          <p className="mt-1">You are playing as {myPlayer} against {opponentUsername}</p>
        </div>
      </div>
    </div>
  );
};

export default OnlineUltimateGame; 