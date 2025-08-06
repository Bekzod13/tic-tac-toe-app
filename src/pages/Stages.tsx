import { useState } from 'react';
import { FaArrowLeft, FaCrown, FaMedal, FaTrophy, FaGem } from 'react-icons/fa';
import { useNavigate } from 'react-router';

type Stage = {
  id: string;
  name: string;
  icon: any;
  color: string;
  gradient: string;
  minPoints: number;
  maxPoints: number;
  minWins: number;
  maxWins: number;
  description: string;
  benefits: string[];
  isCurrentUser?: boolean;
  isUnlocked?: boolean;
};

const Stages = () => {
  const navigate = useNavigate();
  const [selectedStage, setSelectedStage] = useState<string | null>(null);

  // Mock user data
  const currentUser = {
    points: 450,
    wins: 35,
    currentStage: 'gold'
  };

  const stages: Stage[] = [
    {
      id: 'bronze',
      name: 'Bronze',
      icon: FaMedal,
      color: 'text-amber-600',
      gradient: 'from-amber-500 to-orange-500',
      minPoints: 0,
      maxPoints: 100,
      minWins: 0,
      maxWins: 10,
      description: 'Beginner level - Start your journey!',
      benefits: ['Basic game access', 'Simple mode unlocked', 'Basic statistics'],
      isUnlocked: true
    },
    {
      id: 'silver',
      name: 'Silver',
      icon: FaMedal,
      color: 'text-gray-400',
      gradient: 'from-gray-400 to-gray-500',
      minPoints: 101,
      maxPoints: 300,
      minWins: 11,
      maxWins: 30,
      description: 'Intermediate level - Improving your skills!',
      benefits: ['Advanced mode unlocked', 'Detailed statistics', 'Achievement tracking'],
      isUnlocked: true
    },
    {
      id: 'gold',
      name: 'Gold',
      icon: FaTrophy,
      color: 'text-yellow-400',
      gradient: 'from-yellow-400 to-orange-400',
      minPoints: 301,
      maxPoints: 600,
      minWins: 31,
      maxWins: 60,
      description: 'Advanced level - You\'re getting good!',
      benefits: ['Ultimate mode unlocked', 'AI Battle access', 'Premium avatars'],
      isUnlocked: true,
      isCurrentUser: true
    },
    {
      id: 'platinum',
      name: 'Platinum',
      icon: FaGem,
      color: 'text-cyan-400',
      gradient: 'from-cyan-400 to-blue-400',
      minPoints: 601,
      maxPoints: 1000,
      minWins: 61,
      maxWins: 100,
      description: 'Expert level - Master of the game!',
      benefits: ['All game modes', 'Custom themes', 'Priority matchmaking'],
      isUnlocked: false
    },
    {
      id: 'diamond',
      name: 'Diamond',
      icon: FaGem,
      color: 'text-purple-400',
      gradient: 'from-purple-400 to-pink-400',
      minPoints: 1001,
      maxPoints: 9999,
      minWins: 101,
      maxWins: 999,
      description: 'Master level - Elite player status!',
      benefits: ['Exclusive content', 'VIP features', 'Special tournaments'],
      isUnlocked: false
    },
    {
      id: 'legend',
      name: 'Legend',
      icon: FaCrown,
      color: 'text-red-400',
      gradient: 'from-red-400 to-pink-500',
      minPoints: 10000,
      maxPoints: 99999,
      minWins: 1000,
      maxWins: 9999,
      description: 'Legendary status - The ultimate achievement!',
      benefits: ['Legendary title', 'Exclusive rewards', 'Hall of Fame'],
      isUnlocked: false
    }
  ];

  const getProgressPercentage = (stage: Stage) => {
    if (currentUser.points < stage.minPoints) return 0;
    if (currentUser.points >= stage.maxPoints) return 100;
    return ((currentUser.points - stage.minPoints) / (stage.maxPoints - stage.minPoints)) * 100;
  };

  const getCurrentStage = () => {
    return stages.find(stage => stage.id === currentUser.currentStage);
  };

  const getNextStage = () => {
    const currentIndex = stages.findIndex(stage => stage.id === currentUser.currentStage);
    return stages[currentIndex + 1];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="container mx-auto px-4 py-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button 
            onClick={() => navigate('/')} 
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20"
          >
            <FaArrowLeft />
            <span className="hidden sm:inline">Back to Menu</span>
          </button>
          <div className="text-center">
            <h1 className="text-xl sm:text-3xl font-bold text-white mb-1">Player Stages</h1>
            <p className="text-white/60 text-xs sm:text-sm">Progress through different levels</p>
          </div>
        </div>

        {/* Current User Status */}
        <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-lg rounded-2xl p-4 mb-6 border border-yellow-400/30">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-2xl">
              {(() => {
                const currentStage = getCurrentStage();
                if (currentStage?.icon) {
                  const IconComponent = currentStage.icon;
                  return <IconComponent className="text-white" />;
                }
                return null;
              })()}
            </div>
            <div className="flex-1">
              <h2 className="text-base sm:text-xl font-bold text-white">Your Progress</h2>
              <p className="text-white/60 text-sm">Current Stage: {getCurrentStage()?.name}</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-white">{currentUser.points}</div>
              <div className="text-white/60 text-xs">Points</div>
            </div>
          </div>

          {/* Progress to Next Stage */}
          {getNextStage() && (
            <div className="mb-4">
              <div className="flex justify-between text-xs text-white/60 mb-1">
                <span>Progress to {getNextStage()?.name}</span>
                <span>{getProgressPercentage(getNextStage()!)}%</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${getProgressPercentage(getNextStage()!)}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="text-center">
              <div className="text-base font-bold text-green-400">{currentUser.wins}</div>
              <div className="text-white/60 text-xs">Total Wins</div>
            </div>
            <div className="text-center">
              <div className="text-base font-bold text-purple-400">{getNextStage()?.minWins || 0}</div>
              <div className="text-white/60 text-xs">Wins to Next</div>
            </div>
          </div>
        </div>

        {/* Stages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {stages.map((stage) => (
            <div
              key={stage.id}
              className={`
                bg-white/10 backdrop-blur-lg rounded-2xl p-4 border transition-all duration-300 cursor-pointer
                ${stage.isCurrentUser 
                  ? 'border-yellow-400/50 bg-yellow-500/10 ring-2 ring-yellow-400/30' 
                  : stage.isUnlocked 
                    ? 'border-white/20 hover:bg-white/20' 
                    : 'border-white/10 opacity-60'
                }
                ${selectedStage === stage.id ? 'ring-2 ring-white/30' : ''}
              `}
              onClick={() => setSelectedStage(selectedStage === stage.id ? null : stage.id)}
            >
              {/* Stage Header */}
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-12 h-12 bg-gradient-to-r ${stage.gradient} rounded-full flex items-center justify-center`}>
                  <stage.icon className="text-white text-lg" />
                </div>
                <div className="flex-1">
                  <h3 className={`text-lg font-bold ${stage.color}`}>{stage.name}</h3>
                  <p className="text-white/60 text-xs">{stage.description}</p>
                </div>
                {stage.isCurrentUser && (
                  <div className="px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs rounded-full">
                    Current
                  </div>
                )}
              </div>

              {/* Requirements */}
              <div className="mb-3">
                <div className="text-white/60 text-xs mb-1">Requirements:</div>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-white/60">Points:</span>
                    <span className="text-white">{stage.minPoints} - {stage.maxPoints}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Wins:</span>
                    <span className="text-white">{stage.minWins} - {stage.maxWins}</span>
                  </div>
                </div>
              </div>

              {/* Benefits */}
              {selectedStage === stage.id && (
                <div className="mt-3 pt-3 border-t border-white/10">
                  <div className="text-white/60 text-xs mb-2">Benefits:</div>
                  <ul className="space-y-1">
                    {stage.benefits.map((benefit, index) => (
                      <li key={index} className="text-xs text-white/80 flex items-center gap-2">
                        <div className="w-1 h-1 bg-white/60 rounded-full"></div>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
          <h3 className="text-lg font-bold text-white mb-4 text-center">Stage Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                <span className="text-white/60">Current Stage</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-white/40 rounded-full"></div>
                <span className="text-white/60">Unlocked Stages</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-white/20 rounded-full"></div>
                <span className="text-white/60">Locked Stages</span>
              </div>
            </div>
            <div className="text-white/60 text-xs">
              <p>• Progress through stages by winning games and earning points</p>
              <p>• Each stage unlocks new features and benefits</p>
              <p>• Legend status is reserved for the most elite players</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stages; 