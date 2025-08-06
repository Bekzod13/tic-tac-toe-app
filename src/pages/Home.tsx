import { useState } from 'react';
import { FaTrophy, FaPlay, FaBrain, FaRobot, FaCrown, FaMedal, FaWifi, FaGem } from 'react-icons/fa';
import { useNavigate } from 'react-router';

type GameMode = 'simple' | 'ultimate' | 'ai' | 'online-simple' | 'online-ultimate';

const Home = () => {
  const [selectedMode, setSelectedMode] = useState<GameMode | null>(null);

  // Mock tournaments data
  const tournaments = [
    {
      id: '1',
      name: 'Spring Championship 2024',
      status: 'active',
      participants: 16,
      maxParticipants: 32,
      prize: '$500',
      entryFee: 10,
      type: 'single'
    },
    {
      id: '2',
      name: 'Weekly Challenge',
      status: 'upcoming',
      participants: 8,
      maxParticipants: 16,
      prize: '$100',
      entryFee: 5,
      type: 'double'
    }
  ];

  // Mock stages data
  const stages = [
    { id: 'bronze', name: 'Bronze', icon: FaMedal, color: 'text-yellow-600', gradient: 'from-yellow-500 to-orange-500', minPoints: 0, maxPoints: 100, isCurrentUser: false },
    { id: 'silver', name: 'Silver', icon: FaMedal, color: 'text-gray-400', gradient: 'from-gray-400 to-gray-500', minPoints: 101, maxPoints: 300, isCurrentUser: false },
    { id: 'gold', name: 'Gold', icon: FaMedal, color: 'text-yellow-400', gradient: 'from-yellow-400 to-yellow-500', minPoints: 301, maxPoints: 600, isCurrentUser: true },
    { id: 'platinum', name: 'Platinum', icon: FaGem, color: 'text-blue-400', gradient: 'from-blue-400 to-indigo-500', minPoints: 601, maxPoints: 1000, isCurrentUser: false },
    { id: 'diamond', name: 'Diamond', icon: FaGem, color: 'text-purple-400', gradient: 'from-purple-400 to-pink-500', minPoints: 1001, maxPoints: 2000, isCurrentUser: false },
    { id: 'legend', name: 'Legend', icon: FaCrown, color: 'text-red-400', gradient: 'from-red-400 to-pink-500', minPoints: 2001, maxPoints: 9999, isCurrentUser: false }
  ];

  // Mock top players data
  const topPlayers = [
    { id: '1', name: 'Alex_Chen', avatar: '🎮', totalGames: 156, wins: 142, winRate: 91, rank: 1, isCurrentUser: false },
    { id: '2', name: 'Sarah_Kim', avatar: '👑', totalGames: 134, wins: 118, winRate: 88, rank: 2, isCurrentUser: false },
    { id: '3', name: 'Mike_Johnson', avatar: '⚡', totalGames: 98, wins: 82, winRate: 84, rank: 3, isCurrentUser: false },
    { id: '4', name: 'Emma_Wilson', avatar: '🌟', totalGames: 87, wins: 71, winRate: 82, rank: 4, isCurrentUser: false },
    { id: '5', name: 'David_Lee', avatar: '🔥', totalGames: 76, wins: 62, winRate: 82, rank: 5, isCurrentUser: false },
    { id: '6', name: 'Lisa_Park', avatar: '💎', totalGames: 65, wins: 52, winRate: 80, rank: 6, isCurrentUser: false },
    { id: '7', name: 'Tom_Brown', avatar: '🎯', totalGames: 54, wins: 43, winRate: 80, rank: 7, isCurrentUser: false },
    { id: '8', name: 'Anna_Garcia', avatar: '🏆', totalGames: 43, wins: 34, winRate: 79, rank: 8, isCurrentUser: false },
    { id: '9', name: 'Chris_Martin', avatar: '⚔️', totalGames: 32, wins: 25, winRate: 78, rank: 9, isCurrentUser: false },
    { id: '10', name: 'Maria_Silva', avatar: '🎪', totalGames: 21, wins: 16, winRate: 76, rank: 10, isCurrentUser: false }
  ];
  const navigate = useNavigate();
  
  // Mock user profile data - in a real app, this would come from localStorage or API
  const userProfile = {
    username: 'GameMaster2024',
    avatar: '👑',
    level: 15,
    experience: 2340,
    totalGames: 47,
    wins: 28,
    losses: 15,
    draws: 4,
    winRate: 59.6,
    bestWinStreak: 8,
    currentStreak: 3,
    rank: 7,
    isPremium: true
  };

  const experienceToNextLevel = 100 * Math.pow(1.5, userProfile.level);
  const progressPercentage = (userProfile.experience / experienceToNextLevel) * 100;

  const getLevelColor = (level: number) => {
    if (level >= 20) return 'text-purple-400';
    if (level >= 15) return 'text-blue-400';
    if (level >= 10) return 'text-green-400';
    if (level >= 5) return 'text-yellow-400';
    return 'text-orange-400';
  };

  const getRankColor = (rank: number) => {
    if (rank <= 3) return 'text-yellow-400';
    if (rank <= 10) return 'text-blue-400';
    if (rank <= 50) return 'text-green-400';
    return 'text-gray-400';
  };

  const gameModes = [
    {
      id: 'simple' as GameMode,
      title: 'Simple Mode',
      description: 'Classic tic-tac-toe gameplay',
      icon: FaPlay,
      color: 'from-green-500 to-emerald-500',
      features: ['Basic win detection', 'Score tracking', 'Quick games']
    },
    {
      id: 'ultimate' as GameMode,
      title: 'Ultimate Mode',
      description: 'Meta tic-tac-toe with 9 sub-boards',
      icon: FaBrain,
      color: 'from-purple-500 to-pink-500',
      features: ['9 sub-boards', 'Strategic gameplay', 'Board control', 'Meta strategy']
    },
    {
      id: 'ai' as GameMode, 
      title: 'AI Mode',
      description: 'Play against the AI',
      icon: FaRobot,
      color: 'from-red-500 to-pink-500',
      features: ['AI opponent', 'Score tracking', 'Quick games']
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Online Tic Tac Toe</h1>
          <p className="text-white/80">Play against real players worldwide!</p>
        </div>

        {/* Profile Score Section */}
        <div 
          className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-lg rounded-2xl p-4 mb-8 border border-yellow-400/30 cursor-pointer hover:bg-gradient-to-r hover:from-yellow-500/30 hover:to-orange-500/30 transition-all duration-200"
          onClick={() => navigate('/profile')}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="relative">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-2xl sm:text-3xl">
                {userProfile.avatar}
              </div>
              {userProfile.isPremium && (
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-xs">
                  <FaCrown className="text-white" />
                </div>
              )}
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h2 className="text-base sm:text-xl font-bold text-white">{userProfile.username}</h2>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-white/60">
                <span className={`${getLevelColor(userProfile.level)} font-semibold`}>
                  Level {userProfile.level}
                </span>
                <span className={`${getRankColor(userProfile.rank)} font-semibold`}>
                  Rank #{userProfile.rank}
                </span>
                {userProfile.isPremium && (
                  <span className="text-purple-400 font-semibold flex items-center gap-1">
                    <FaCrown className="text-xs" />
                    Premium
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Experience Bar */}
          <div className="mb-4">
            <div className="flex justify-between text-xs text-white/60 mb-1">
              <span>Experience: {userProfile.experience}</span>
              <span>Next Level: {Math.ceil(experienceToNextLevel)}</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="text-center">
              <div className="text-base sm:text-lg font-bold text-white">{userProfile.totalGames}</div>
              <div className="text-white/60 text-xs">Total Games</div>
            </div>
            <div className="text-center">
              <div className="text-base sm:text-lg font-bold text-green-400">{userProfile.winRate}%</div>
              <div className="text-white/60 text-xs">Win Rate</div>
            </div>
            <div className="text-center">
              <div className="text-base sm:text-lg font-bold text-yellow-400">{userProfile.currentStreak}</div>
              <div className="text-white/60 text-xs">Current Streak</div>
            </div>
            <div className="text-center">
              <div className="text-base sm:text-lg font-bold text-purple-400">{userProfile.bestWinStreak}</div>
              <div className="text-white/60 text-xs">Best Streak</div>
            </div>
          </div>
        </div>

        {/* Online Gaming Section */}
        <div className="mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-6 text-center">Play Online</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div
              className={`bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                selectedMode === 'online-simple' ? 'ring-4 ring-white/30 bg-white/20' : ''
              }`}
              onClick={() => setSelectedMode('online-simple')}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center">
                  <FaWifi className="text-white text-2xl" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Online Simple</h3>
                  <p className="text-white/60 text-sm">Classic 3x3 vs real players</p>
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-white/80">
                  <div className="w-2 h-2 bg-white/60 rounded-full"></div>
                  Real-time multiplayer
                </li>
                <li className="flex items-center gap-2 text-white/80">
                  <div className="w-2 h-2 bg-white/60 rounded-full"></div>
                  Find opponents instantly
                </li>
                <li className="flex items-center gap-2 text-white/80">
                  <div className="w-2 h-2 bg-white/60 rounded-full"></div>
                  Global leaderboards
                </li>
              </ul>

              <button
                className={`w-full py-4 px-6 rounded-2xl font-semibold text-white transition-all duration-200 ${
                  selectedMode === 'online-simple'
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                    : 'bg-white/10 hover:bg-white/20'
                }`}
                onClick={(e) => {
                  e.stopPropagation();
                  navigate('/online');
                }}
              >
                {selectedMode === 'online-simple' ? 'Start Online Game' : 'Play Online'}
              </button>
            </div>

            <div
              className={`bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                selectedMode === 'online-ultimate' ? 'ring-4 ring-white/30 bg-white/20' : ''
              }`}
              onClick={() => setSelectedMode('online-ultimate')}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center">
                  <FaWifi className="text-white text-2xl" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Online Ultimate</h3>
                  <p className="text-white/60 text-sm">9 sub-boards vs real players</p>
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-white/80">
                  <div className="w-2 h-2 bg-white/60 rounded-full"></div>
                  Advanced meta-game
                </li>
                <li className="flex items-center gap-2 text-white/80">
                  <div className="w-2 h-2 bg-white/60 rounded-full"></div>
                  Strategic gameplay
                </li>
                <li className="flex items-center gap-2 text-white/80">
                  <div className="w-2 h-2 bg-white/60 rounded-full"></div>
                  Competitive rankings
                </li>
              </ul>

              <button
                className={`w-full py-4 px-6 rounded-2xl font-semibold text-white transition-all duration-200 ${
                  selectedMode === 'online-ultimate'
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-500'
                    : 'bg-white/10 hover:bg-white/20'
                }`}
                onClick={(e) => {
                  e.stopPropagation();
                  navigate('/online');
                }}
              >
                {selectedMode === 'online-ultimate' ? 'Start Online Game' : 'Play Online'}
              </button>
            </div>
          </div>
        </div>

        {/* Local Games Section */}
        <div className="mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-6 text-center">Local Games</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {gameModes.map((mode) => (
              <div
                key={mode.id}
                className={`bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/20 cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                  selectedMode === mode.id ? 'ring-4 ring-white/30 bg-white/20' : ''
                }`}
                onClick={() => setSelectedMode(mode.id)}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${mode.color} rounded-2xl flex items-center justify-center`}>
                    <mode.icon className="text-white text-xl" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{mode.title}</h3>
                    <p className="text-white/60 text-sm">{mode.description}</p>
                  </div>
                </div>

                <button
                  className={`w-full py-3 px-4 rounded-2xl font-semibold text-white transition-all duration-200 ${
                    selectedMode === mode.id
                      ? `bg-gradient-to-r ${mode.color}`
                      : 'bg-white/10 hover:bg-white/20'
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    // Navigate to game with selected mode
                    console.log(`Starting ${mode.id} game`);
                    if (mode.id === 'simple') {
                      navigate('/simple');
                    } else if (mode.id === 'ultimate') {
                      navigate('/ultimate');
                    } else {
                      navigate('/ai');
                    }
                  }}
                >
                  {selectedMode === mode.id ? 'Start Game' : 'Play Local'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Tournaments Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-white">Active Tournaments</h2>
            <button 
              onClick={() => navigate('/tournaments')}
              className="text-white/60 hover:text-white text-sm transition-colors"
            >
              View All →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tournaments.map((tournament) => (
              <div
                key={tournament.id}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20 cursor-pointer hover:bg-white/20 transition-all duration-200"
                onClick={() => navigate('/tournaments')}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <FaTrophy className="text-yellow-400" />
                    <span className="text-white font-semibold">{tournament.name}</span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    tournament.status === 'active' 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {tournament.status.toUpperCase()}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-white/60">
                  <span>{tournament.participants}/{tournament.maxParticipants} players</span>
                  <span className="text-green-400 font-semibold">{tournament.prize}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stages Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-white">Player Stages</h2>
            <button 
              onClick={() => navigate('/stages')}
              className="text-white/60 hover:text-white text-sm transition-colors"
            >
              View All →
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {stages.map((stage) => (
              <div
                key={stage.id}
                className={`bg-white/10 backdrop-blur-lg rounded-2xl p-3 border transition-all duration-200 cursor-pointer ${
                  stage.isCurrentUser 
                    ? 'border-yellow-400/50 bg-yellow-400/10 ring-2 ring-yellow-400/30' 
                    : 'border-white/20 hover:bg-white/20'
                }`}
                onClick={() => navigate('/stages')}
              >
                <div className="text-center">
                  <div className={`w-8 h-8 bg-gradient-to-r ${stage.gradient} rounded-full flex items-center justify-center mx-auto mb-2`}>
                    {(() => {
                      const IconComponent = stage.icon;
                      return <IconComponent className="text-white text-sm" />;
                    })()}
                  </div>
                  <h3 className={`text-sm font-bold ${stage.color}`}>{stage.name}</h3>
                  <p className="text-white/60 text-xs">{stage.minPoints}-{stage.maxPoints} pts</p>
                  {stage.isCurrentUser && (
                    <div className="mt-1 px-1 py-0.5 bg-yellow-500/20 text-yellow-400 text-xs rounded-full">
                      Current
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leaderboard Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-white">Top 10 Players</h2>
            <button 
              onClick={() => navigate('/leaderboard')}
              className="text-white/60 hover:text-white text-sm transition-colors"
            >
              View All →
            </button>
          </div>
          
          {/* Top Players List */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
            <div className="space-y-3">
              {(() => {
                // Check if current user is in top 10
                const isCurrentUserInTop = topPlayers.some(p => p.name === userProfile.username);
                // If not, add current user to the end
                const leaderboard = isCurrentUserInTop
                  ? topPlayers
                  : [...topPlayers, {
                      id: 'me',
                      name: userProfile.username,
                      avatar: userProfile.avatar,
                      totalGames: userProfile.totalGames,
                      wins: userProfile.wins,
                      winRate: Math.round(userProfile.winRate),
                      rank: userProfile.rank,
                      isCurrentUser: true
                    }];
                return leaderboard.map((player) => (
                  <div
                    key={player.id}
                    className={`bg-white/5 rounded-xl p-3 hover:bg-white/10 transition-all duration-200 cursor-pointer ${
                      (player.name === userProfile.username || player.isCurrentUser) ? 'ring-2 ring-yellow-400/60 bg-yellow-400/10' : ''
                    }`}
                    onClick={() => navigate('/leaderboard')}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          <div className="w-6 h-6 flex items-center justify-center">
                            {player.rank === 1 && <FaCrown className="text-yellow-400 text-sm" />}
                            {player.rank === 2 && <FaMedal className="text-gray-400 text-sm" />}
                            {player.rank === 3 && <FaMedal className="text-orange-400 text-sm" />}
                            {player.rank > 3 && <span className="text-white/60 text-xs">#{player.rank}</span>}
                          </div>
                          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-sm">
                            {player.avatar}
                          </div>
                        </div>
                        <div className="min-w-0 flex-1">
                          <h4 className="text-sm font-semibold text-white truncate">{player.name}</h4>
                          <p className="text-white/60 text-xs">{player.totalGames} games • {player.winRate}% win rate</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-white">{player.wins} wins</div>
                        <div className="text-white/60 text-xs">#{player.rank}</div>
                      </div>
                    </div>
                  </div>
                ));
              })()}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Home;