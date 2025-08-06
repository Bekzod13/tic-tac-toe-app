import { useState } from 'react';
import { FaArrowLeft, FaMedal, FaCrown, FaFire, FaSearch } from 'react-icons/fa';
import { useNavigate } from 'react-router';

type Player = {
  id: string;
  name: string;
  username?: string;
  avatar: string;
  totalGames: number;
  wins: number;
  losses: number;
  draws: number;
  winRate: number;
  bestWinStreak: number;
  currentStreak: number;
  rank: number;
  isCurrentUser: boolean;
  lastPlayed: string;
  favoriteGame: string;
};

const Leaderboard = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Mock data - in a real app this would come from an API
  const currentUser: Player = {
    id: 'current-user',
    name: 'You',
    avatar: '👤',
    totalGames: 47,
    wins: 28,
    losses: 15,
    draws: 4,
    winRate: 59.6,
    bestWinStreak: 8,
    currentStreak: 3,
    rank: 3,
    isCurrentUser: true,
    lastPlayed: '2 hours ago',
    favoriteGame: 'Ultimate'
  };

  const topPlayers: Player[] = [
    {
      id: 'player-1',
      name: 'Alex Chen',
      avatar: '👑',
      totalGames: 156,
      wins: 134,
      losses: 18,
      draws: 4,
      winRate: 85.9,
      bestWinStreak: 23,
      currentStreak: 7,
      rank: 1,
      isCurrentUser: false,
      lastPlayed: '1 hour ago',
      favoriteGame: 'Ultimate'
    },
    {
      id: 'player-2',
      name: 'Sarah Kim',
      avatar: '⭐',
      totalGames: 89,
      wins: 67,
      losses: 19,
      draws: 3,
      winRate: 75.3,
      bestWinStreak: 15,
      currentStreak: 2,
      rank: 2,
      isCurrentUser: false,
      lastPlayed: '30 minutes ago',
      favoriteGame: 'Simple'
    },
    {
      id: 'player-3',
      name: 'Mike Johnson',
      avatar: '🔥',
      totalGames: 203,
      wins: 145,
      losses: 52,
      draws: 6,
      winRate: 71.4,
      bestWinStreak: 18,
      currentStreak: 1,
      rank: 4,
      isCurrentUser: false,
      lastPlayed: '3 hours ago',
      favoriteGame: 'AI Battle'
    },
    {
      id: 'player-4',
      name: 'Emma Davis',
      avatar: '💎',
      totalGames: 67,
      wins: 52,
      losses: 12,
      draws: 3,
      winRate: 77.6,
      bestWinStreak: 12,
      currentStreak: 5,
      rank: 5,
      isCurrentUser: false,
      lastPlayed: '45 minutes ago',
      favoriteGame: 'Ultimate'
    },
    {
      id: 'player-5',
      name: 'David Wilson',
      avatar: '⚡',
      totalGames: 134,
      wins: 98,
      losses: 31,
      draws: 5,
      winRate: 73.1,
      bestWinStreak: 16,
      currentStreak: 0,
      rank: 6,
      isCurrentUser: false,
      lastPlayed: '1 day ago',
      favoriteGame: 'Simple'
    }
  ];

  const allPlayers = [currentUser, ...topPlayers].sort((a, b) => a.rank - b.rank);
  
  const filteredPlayers = allPlayers.filter(player =>
    player.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    player.username?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <FaCrown className="text-yellow-400 text-sm" />;
      case 2: return <FaMedal className="text-gray-300 text-sm" />;
      case 3: return <FaMedal className="text-amber-600 text-sm" />;
      default: return <span className="text-white/60 font-bold text-sm">{rank}</span>;
    }
  };

  const getWinRateColor = (winRate: number) => {
    if (winRate >= 80) return 'text-green-400';
    if (winRate >= 60) return 'text-yellow-400';
    if (winRate >= 40) return 'text-orange-400';
    return 'text-red-400';
  };

  const getStreakColor = (streak: number) => {
    if (streak >= 10) return 'text-red-400';
    if (streak >= 5) return 'text-orange-400';
    if (streak >= 3) return 'text-yellow-400';
    return 'text-green-400';
  };

  const getGameIcon = (game: string) => {
    switch (game) {
      case 'Ultimate': return '🎯';
      case 'Simple': return '⚡';
      case 'AI Battle': return '🤖';
      default: return '🎮';
    }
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
            <h1 className="text-xl sm:text-3xl font-bold text-white mb-1">Leaderboard</h1>
            <p className="text-white/60 text-xs sm:text-sm">Top players and your stats</p>
          </div>
        </div>

        {/* Search */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 mb-6 border border-white/20">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60" />
            <input
              type="text"
              placeholder="Search players by username..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/10 text-white rounded-xl border border-white/20 placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/20"
            />
          </div>
        </div>

        {/* Current User Stats */}
        <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-lg rounded-2xl p-4 mb-6 border border-yellow-400/30">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-xl sm:text-2xl">
              {currentUser.avatar}
            </div>
            <div>
              <h2 className="text-base sm:text-xl font-bold text-white flex items-center gap-2">
                {currentUser.name}
                <span className="text-yellow-400 text-sm sm:text-base">#{currentUser.rank}</span>
              </h2>
              <p className="text-white/60 text-xs sm:text-sm">Your performance</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="text-center">
              <div className="text-base sm:text-lg font-bold text-white">{currentUser.totalGames}</div>
              <div className="text-white/60 text-xs">Total Games</div>
            </div>
            <div className="text-center">
              <div className={`text-base sm:text-lg font-bold ${getWinRateColor(currentUser.winRate)}`}>
                {currentUser.winRate}%
              </div>
              <div className="text-white/60 text-xs">Win Rate</div>
            </div>
            <div className="text-center">
              <div className={`text-base sm:text-lg font-bold ${getStreakColor(currentUser.currentStreak)}`}>
                {currentUser.currentStreak}
              </div>
              <div className="text-white/60 text-xs">Current Streak</div>
            </div>
            <div className="text-center">
              <div className="text-base sm:text-lg font-bold text-purple-400">{currentUser.bestWinStreak}</div>
              <div className="text-white/60 text-xs">Best Streak</div>
            </div>
          </div>
        </div>

        {/* Top Players */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
          <h3 className="text-lg sm:text-xl font-bold text-white mb-4 text-center">Top Players</h3>
          
          <div className="space-y-3">
            {filteredPlayers.map((player) => (
              <div
                key={player.id}
                className={`bg-white/5 rounded-xl p-3 transition-all duration-200 hover:bg-white/10 ${
                  player.isCurrentUser ? 'ring-2 ring-yellow-400/50' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <div className="w-6 h-6 flex items-center justify-center">
                        {getRankIcon(player.rank)}
                      </div>
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-base sm:text-lg">
                        {player.avatar}
                      </div>
                    </div>
                    
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm sm:text-lg font-semibold text-white truncate">{player.name}</h4>
                        {player.isCurrentUser && (
                          <span className="px-1 py-0.5 bg-yellow-500/20 text-yellow-400 text-xs rounded-full flex-shrink-0">
                            YOU
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-xs sm:text-sm text-white/60">
                        <span>{player.totalGames} games</span>
                        <span className={`${getWinRateColor(player.winRate)}`}>
                          {player.winRate}% win rate
                        </span>
                        <span className="flex items-center gap-1">
                          <FaFire className={`${getStreakColor(player.currentStreak)} text-xs`} />
                          {player.currentStreak} streak
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right text-xs">
                    <div className="flex items-center gap-1 text-white/60">
                      <span>{getGameIcon(player.favoriteGame)}</span>
                      <span className="hidden sm:inline">{player.favoriteGame}</span>
                    </div>
                    <div className="text-white/40">{player.lastPlayed}</div>
                  </div>
                </div>

                {/* Detailed Stats - Mobile Optimized */}
                <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-white/10">
                  <div className="text-center">
                    <div className="text-green-400 font-bold text-sm">{player.wins}</div>
                    <div className="text-white/60 text-xs">Wins</div>
                  </div>
                  <div className="text-center">
                    <div className="text-red-400 font-bold text-sm">{player.losses}</div>
                    <div className="text-white/60 text-xs">Losses</div>
                  </div>
                  <div className="text-center">
                    <div className="text-blue-400 font-bold text-sm">{player.draws}</div>
                    <div className="text-white/60 text-xs">Draws</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievement Section */}
        <div className="mt-6 bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
          <h3 className="text-lg sm:text-xl font-bold text-white mb-4 text-center">Achievements</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl p-3 text-center">
              <div className="text-2xl sm:text-3xl mb-1">🏆</div>
              <div className="text-white font-semibold text-sm">Top 3 Player</div>
              <div className="text-white/60 text-xs">Ranked #3 globally</div>
            </div>
            <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl p-3 text-center">
              <div className="text-2xl sm:text-3xl mb-1">🔥</div>
              <div className="text-white font-semibold text-sm">Hot Streak</div>
              <div className="text-white/60 text-xs">8 wins in a row</div>
            </div>
            <div className="bg-gradient-to-r from-blue-500/20 to-indigo-500/20 rounded-xl p-3 text-center">
              <div className="text-2xl sm:text-3xl mb-1">🎯</div>
              <div className="text-white font-semibold text-sm">Ultimate Master</div>
              <div className="text-white/60 text-xs">Favorite game: Ultimate</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard; 