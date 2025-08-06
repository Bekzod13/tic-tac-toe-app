import { useEffect, useState } from 'react';
import { FaTrophy, FaMedal, FaTimes, FaPlay, FaRedo, FaHome } from 'react-icons/fa';

type GameOverPopupProps = {
  isOpen: boolean;
  onClose: () => void;
  winner: 'X' | 'O' | null;
  isDraw: boolean;
  onNewGame: () => void;
  onResetScore: () => void;
  onGoHome: () => void;
  player1Name?: string;
  player2Name?: string;
  gameMode?: string;
};

const GameOverPopup = ({ 
  isOpen, 
  onClose, 
  winner, 
  isDraw, 
  onNewGame, 
  onResetScore, 
  onGoHome,
  player1Name = 'Player X',
  player2Name = 'Player O',
  gameMode = 'Game'
}: GameOverPopupProps) => {
  const [showConfetti, setShowConfetti] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShowConfetti(true);
      setTimeout(() => setShowContent(true), 300);
    } else {
      setShowConfetti(false);
      setShowContent(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const getWinnerName = () => {
    if (winner === 'X') return player1Name;
    if (winner === 'O') return player2Name;
    return '';
  };

  const getMessage = () => {
    if (isDraw) return "It's a Draw!";
    if (winner) return `${getWinnerName()} Wins!`;
    return "Game Over!";
  };

  const getIcon = () => {
    if (isDraw) return <FaMedal className="text-yellow-400 text-6xl" />;
    if (winner) return <FaTrophy className="text-yellow-400 text-6xl" />;
    return <FaTimes className="text-gray-400 text-6xl" />;
  };

  const getGradient = () => {
    if (isDraw) return 'from-yellow-500/20 to-orange-500/20';
    if (winner) return 'from-green-500/20 to-emerald-500/20';
    return 'from-gray-500/20 to-gray-600/20';
  };

  const getBorderColor = () => {
    if (isDraw) return 'border-yellow-400/30';
    if (winner) return 'border-green-400/30';
    return 'border-gray-400/30';
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      {/* Confetti Animation */}
      {showConfetti && winner && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-2 h-2 rounded-full animate-ping`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                backgroundColor: ['#fbbf24', '#f59e0b', '#d97706', '#92400e'][Math.floor(Math.random() * 4)],
                animationDelay: `${Math.random() / 2}s`,
                animationDuration: `${2 + Math.random()}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Main Popup */}
      <div 
        className={`bg-white/10 backdrop-blur-lg rounded-3xl p-8 border ${getBorderColor()} max-w-md w-full transform transition-all duration-500 ${
          showContent ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
      >
        {/* Header */}
        <div className="text-center mb-6">
          <div className={`w-24 h-24 bg-gradient-to-r ${getGradient()} rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse`}>
            {getIcon()}
          </div>
          <h2 className="text-3xl font-bold text-white mb-2 animate-ping">
            {isDraw ? 'Draw!' : 'Congratulations!'}
          </h2>
          <p className="text-xl text-white/80 mb-4">{getMessage()}</p>
          {winner && (
            <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-2xl p-4 border border-yellow-400/30">
              <div className="flex items-center justify-center gap-2">
                <FaTrophy className="text-yellow-400 text-2xl" />
                <span className="text-yellow-400 font-bold text-lg">{getWinnerName()}</span>
              </div>
              <p className="text-white/60 text-sm mt-1">Winner of {gameMode}</p>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={onNewGame}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2"
          >
            <FaPlay className="text-sm" />
            New Game
          </button>
          
          <button
            onClick={onResetScore}
            className="w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2"
          >
            <FaRedo className="text-sm" />
            Reset Score
          </button>
          
          <button
            onClick={onGoHome}
            className="w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2"
          >
            <FaHome className="text-sm" />
            Back to Menu
          </button>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/60 hover:text-white text-2xl transition-colors"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default GameOverPopup; 