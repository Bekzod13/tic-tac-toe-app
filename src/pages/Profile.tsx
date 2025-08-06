import { useState } from 'react';
import { FaArrowLeft, FaEdit, FaCrown, FaCog } from 'react-icons/fa';
import { useNavigate } from 'react-router';

type Avatar = {
  id: string;
  emoji: string;
  name: string;
  isPremium: boolean;
  isUnlocked: boolean;
};

type UserProfile = {
  username: string;
  email: string;
  avatar: string;
  level: number;
  experience: number;
  totalGames: number;
  wins: number;
  losses: number;
  draws: number;
  winRate: number;
  bestWinStreak: number;
  currentStreak: number;
  rank: number;
  joinDate: string;
  lastPlayed: string;
  favoriteGame: string;
  achievements: string[];
  isPremium: boolean;
};

const Profile = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [showAvatarSelector, setShowAvatarSelector] = useState(false);
  const [tempUsername, setTempUsername] = useState('');

  // Mock user data
  const [userProfile, setUserProfile] = useState<UserProfile>({
    username: 'GameMaster2024',
    email: 'player@example.com',
    avatar: '👑',
    level: 15,
    experience: 2340,
    totalGames: 156,
    wins: 98,
    losses: 45,
    draws: 13,
    winRate: 62.8,
    bestWinStreak: 12,
    currentStreak: 3,
    rank: 7,
    joinDate: '2024-01-15',
    lastPlayed: '2 hours ago',
    favoriteGame: 'Ultimate',
    achievements: ['First Win', 'Hot Streak', 'Ultimate Master', 'Top 10 Player'],
    isPremium: true
  });

  const avatars: Avatar[] = [
    // Default Avatars
    { id: '1', emoji: '👤', name: 'Default', isPremium: false, isUnlocked: true },
    { id: '2', emoji: '🎮', name: 'Gamer', isPremium: false, isUnlocked: true },
    { id: '3', emoji: '⚡', name: 'Speed', isPremium: false, isUnlocked: true },
    { id: '4', emoji: '🔥', name: 'Fire', isPremium: false, isUnlocked: true },
    { id: '5', emoji: '💎', name: 'Diamond', isPremium: false, isUnlocked: true },
    { id: '6', emoji: '⭐', name: 'Star', isPremium: false, isUnlocked: true },
    
    // Premium Avatars
    { id: '7', emoji: '👑', name: 'Crown', isPremium: true, isUnlocked: true },
    { id: '8', emoji: '🐉', name: 'Dragon', isPremium: true, isUnlocked: true },
    { id: '9', emoji: '🚀', name: 'Rocket', isPremium: true, isUnlocked: true },
    { id: '10', emoji: '🌈', name: 'Rainbow', isPremium: true, isUnlocked: true },
    { id: '11', emoji: '🎯', name: 'Target', isPremium: true, isUnlocked: false },
    { id: '12', emoji: '⚔️', name: 'Warrior', isPremium: true, isUnlocked: false },
  ];

  const experienceToNextLevel = 100 * Math.pow(1.5, userProfile.level);
  const progressPercentage = (userProfile.experience / experienceToNextLevel) * 100;

  const handleSaveUsername = () => {
    if (tempUsername.trim().length >= 3) {
      setUserProfile(prev => ({ ...prev, username: tempUsername.trim() }));
      setIsEditing(false);
    }
  };

  const handleAvatarSelect = (avatar: Avatar) => {
    if (avatar.isUnlocked) {
      setUserProfile(prev => ({ ...prev, avatar: avatar.emoji }));
      setShowAvatarSelector(false);
    }
  };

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
            <h1 className="text-xl sm:text-3xl font-bold text-white mb-1">Profile</h1>
            <p className="text-white/60 text-xs sm:text-sm">Your gaming profile</p>
          </div>
          <button 
            onClick={() => navigate('/settings')}
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20"
          >
            <FaCog />
            <span className="hidden sm:inline">Settings</span>
          </button>
        </div>

        {/* Profile Header */}
        <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-lg rounded-2xl p-4 mb-6 border border-yellow-400/30">
          <div className="flex items-center gap-4 mb-4">
            <div className="relative">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-2xl sm:text-3xl cursor-pointer" onClick={() => setShowAvatarSelector(true)}>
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
                {isEditing ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={tempUsername}
                      onChange={(e) => setTempUsername(e.target.value)}
                      className="bg-white/10 text-white px-2 py-1 rounded text-sm border border-white/20"
                      placeholder="Enter username"
                      maxLength={20}
                    />
                    <button onClick={handleSaveUsername} className="text-green-400 text-sm">Save</button>
                    <button onClick={() => setIsEditing(false)} className="text-red-400 text-sm">Cancel</button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <h2 className="text-base sm:text-xl font-bold text-white">{userProfile.username}</h2>
                    <button onClick={() => {
                      setTempUsername(userProfile.username);
                      setIsEditing(true);
                    }} className="text-white/60 hover:text-white">
                      <FaEdit className="text-sm" />
                    </button>
                  </div>
                )}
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

        {/* Detailed Stats */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 mb-6 border border-white/20">
          <h3 className="text-lg font-bold text-white mb-4">Game Statistics</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-white/60">Wins:</span>
                <span className="text-green-400 font-semibold">{userProfile.wins}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Losses:</span>
                <span className="text-red-400 font-semibold">{userProfile.losses}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Draws:</span>
                <span className="text-blue-400 font-semibold">{userProfile.draws}</span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-white/60">Favorite Game:</span>
                <span className="text-white font-semibold">{userProfile.favoriteGame}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Member Since:</span>
                <span className="text-white font-semibold">{new Date(userProfile.joinDate).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Last Played:</span>
                <span className="text-white font-semibold">{userProfile.lastPlayed}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
          <h3 className="text-lg font-bold text-white mb-4">Achievements</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {userProfile.achievements.map((achievement, index) => (
              <div key={index} className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl p-3 flex items-center gap-3">
                <div className="text-2xl">🏆</div>
                <div>
                  <div className="text-white font-semibold text-sm">{achievement}</div>
                  <div className="text-white/60 text-xs">Achievement unlocked</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Avatar Selector Modal */}
        {showAvatarSelector && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 max-w-md w-full">
              <h3 className="text-lg font-bold text-white mb-4">Select Avatar</h3>
              <div className="grid grid-cols-4 gap-3 mb-4">
                {avatars.map((avatar) => (
                  <button
                    key={avatar.id}
                    onClick={() => handleAvatarSelect(avatar)}
                    disabled={!avatar.isUnlocked}
                    className={`
                      aspect-square rounded-xl flex items-center justify-center text-2xl transition-all duration-200
                      ${avatar.isUnlocked 
                        ? 'bg-white/10 hover:bg-white/20 cursor-pointer' 
                        : 'bg-white/5 cursor-not-allowed opacity-50'
                      }
                      ${userProfile.avatar === avatar.emoji ? 'ring-2 ring-yellow-400' : ''}
                    `}
                  >
                    {avatar.emoji}
                    {avatar.isPremium && (
                      <div className="absolute top-1 right-1 w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                        <FaCrown className="text-white text-xs" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
              <div className="text-center text-white/60 text-sm mb-4">
                <p>Premium avatars are available for premium users</p>
              </div>
              <button
                onClick={() => setShowAvatarSelector(false)}
                className="w-full py-2 px-4 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-all duration-200"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile; 