import { useState } from 'react';
import { FaArrowLeft, FaSearch, FaPlay, FaUser, FaDice, FaTimes, FaCircle} from 'react-icons/fa';
import { useNavigate } from 'react-router';

type GameType = 'simple' | 'ultimate';
type PlayerChoice = 'X' | 'O' | 'random';
type OnlineStatus = 'searching' | 'found' | 'connecting' | 'connected' | 'disconnected';

const OnlineGame = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGameType, setSelectedGameType] = useState<GameType>('simple');
  const [selectedPlayer, setSelectedPlayer] = useState<PlayerChoice>('random');
  const [onlineStatus, setOnlineStatus] = useState<OnlineStatus>('disconnected');
  const [foundPlayer, setFoundPlayer] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  // Mock online players data
  const onlinePlayers = [
    { id: '1', username: 'Alex_Chen', gameType: 'simple', status: 'online', rating: 1250 },
    { id: '2', username: 'Sarah_Kim', gameType: 'ultimate', status: 'online', rating: 1380 },
    { id: '3', username: 'Mike_Johnson', gameType: 'simple', status: 'online', rating: 1120 },
    { id: '4', username: 'Emma_Wilson', gameType: 'ultimate', status: 'online', rating: 1450 },
    { id: '5', username: 'David_Lee', gameType: 'simple', status: 'online', rating: 1320 },
  ];

  const gameTypes = [
    {
      id: 'simple',
      name: 'Simple Mode',
      description: 'Classic 3x3 Tic-Tac-Toe',
      icon: FaTimes,
      color: 'from-green-500 to-emerald-500',
      players: onlinePlayers.filter(p => p.gameType === 'simple').length
    },
    {
      id: 'ultimate',
      name: 'Ultimate Mode',
      description: '9 sub-boards, meta-game',
      icon: FaCircle,
      color: 'from-blue-500 to-indigo-500',
      players: onlinePlayers.filter(p => p.gameType === 'ultimate').length
    }
  ];

  const playerChoices = [
    {
      id: 'X',
      name: 'Play as X',
      description: 'You will play as X (Red)',
      icon: FaTimes,
      color: 'from-red-500 to-pink-500'
    },
    {
      id: 'O',
      name: 'Play as O',
      description: 'You will play as O (Blue)',
      icon: FaCircle,
      color: 'from-blue-500 to-indigo-500'
    },
    {
      id: 'random',
      name: 'Random',
      description: 'Randomly assigned X or O',
      icon: FaDice,
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    setOnlineStatus('searching');
    
    // Simulate search delay
    setTimeout(() => {
      const found = onlinePlayers.find(p => 
        p.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.id === searchQuery
      );
      
      if (found) {
        setFoundPlayer(found.username);
        setOnlineStatus('found');
      } else {
        setFoundPlayer(null);
        setOnlineStatus('disconnected');
      }
      setIsSearching(false);
    }, 2000);
  };

  const handleStartGame = () => {
    if (!foundPlayer) return;
    
    setOnlineStatus('connecting');
    
    // Simulate connection delay
    setTimeout(() => {
      setOnlineStatus('connected');
      // Navigate to the appropriate online game
      if (selectedGameType === 'simple') {
        navigate(`/online-simple?opponent=${foundPlayer}&player=${selectedPlayer}`);
      } else {
        navigate(`/online-ultimate?opponent=${foundPlayer}&player=${selectedPlayer}`);
      }
    }, 1500);
  };

  const getStatusColor = (status: OnlineStatus) => {
    switch (status) {
      case 'searching': return 'text-yellow-400';
      case 'found': return 'text-green-400';
      case 'connecting': return 'text-blue-400';
      case 'connected': return 'text-green-400';
      case 'disconnected': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getStatusIcon = (status: OnlineStatus) => {
    switch (status) {
      case 'searching': return '🔍';
      case 'found': return '✅';
      case 'connecting': return '🔄';
      case 'connected': return '🟢';
      case 'disconnected': return '🔴';
      default: return '⚪';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="container mx-auto px-4 py-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button 
            onClick={() => navigate('/')} 
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20"
          >
            <FaArrowLeft />
            <span className="hidden sm:inline">Back to Menu</span>
          </button>
          <div className="text-center">
            <h1 className="text-xl sm:text-3xl font-bold text-white mb-1">Online Multiplayer</h1>
            <p className="text-white/60 text-xs sm:text-sm">Play against real players!</p>
          </div>
        </div>

        {/* Search Section */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-white/20">
          <h2 className="text-xl font-bold text-white mb-4">Find Player</h2>
          
          <div className="flex gap-3 mb-4">
            <div className="flex-1 relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60" />
              <input
                type="text"
                placeholder="Enter username or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/10 text-white rounded-xl border border-white/20 placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/20"
              />
            </div>
            <button
              onClick={handleSearch}
              disabled={!searchQuery.trim() || isSearching}
              className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 disabled:from-gray-500 disabled:to-gray-600 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center gap-2"
            >
              {isSearching ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                </>
              ) : (
                <>
                  <FaSearch />
                </>
              )}
            </button>
          </div>

          {/* Search Results */}
          {foundPlayer && (
            <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl p-4 border border-green-400/30">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 min-w-12 min-h-12  bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                    <FaUser className="text-white text-xl" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">{foundPlayer}</h3>
                    <p className="text-white/60 text-sm">Online • Ready to play</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{getStatusIcon(onlineStatus)}</span>
                  <span className={`text-sm font-semibold ${getStatusColor(onlineStatus)}`}>
                    {onlineStatus.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Game Type Selection */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-white mb-4">Select Game Type</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {gameTypes.map((type) => (
              <div
                key={type.id}
                className={`bg-white/10 backdrop-blur-lg rounded-2xl p-6 border cursor-pointer transition-all duration-300 ${
                  selectedGameType === type.id 
                    ? 'border-white/50 bg-white/20 ring-2 ring-white/30' 
                    : 'border-white/20 hover:bg-white/20'
                }`}
                onClick={() => setSelectedGameType(type.id as GameType)}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-16 h-16 bg-gradient-to-r ${type.color} rounded-2xl flex items-center justify-center`}>
                    <type.icon className="text-white text-2xl" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white">{type.name}</h3>
                    <p className="text-white/60 text-sm">{type.description}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/60 text-sm">{type.players} players online</span>
                  {selectedGameType === type.id && (
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Player Choice Selection */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-white mb-4">Choose Your Player</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {playerChoices.map((choice) => (
              <div
                key={choice.id}
                className={`bg-white/10 backdrop-blur-lg rounded-2xl p-6 border cursor-pointer transition-all duration-300 ${
                  selectedPlayer === choice.id 
                    ? 'border-white/50 bg-white/20 ring-2 ring-white/30' 
                    : 'border-white/20 hover:bg-white/20'
                }`}
                onClick={() => setSelectedPlayer(choice.id as PlayerChoice)}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-16 h-16 bg-gradient-to-r ${choice.color} rounded-2xl flex items-center justify-center`}>
                    <choice.icon className="text-white text-2xl" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white">{choice.name}</h3>
                    <p className="text-white/60 text-sm">{choice.description}</p>
                  </div>
                </div>
                {selectedPlayer === choice.id && (
                  <div className="flex items-center justify-center">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Online Players List */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
          <h2 className="text-xl font-bold text-white mb-4">Online Players</h2>
          <div className="space-y-3">
            {onlinePlayers.map((player) => (
              <div
                key={player.id}
                className="bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-all duration-200 cursor-pointer"
                onClick={() => {
                  setSearchQuery(player.username);
                  handleSearch();
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                      <FaUser className="text-white" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">{player.username}</h4>
                      <p className="text-white/60 text-sm">
                        {player.gameType === 'simple' ? 'Simple Mode' : 'Ultimate Mode'} • Rating: {player.rating}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-green-400 text-sm font-semibold">Online</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Start Game Button */}
        {foundPlayer && (
          <div className="mt-6">
            <button
              onClick={handleStartGame}
              disabled={onlineStatus === 'connecting'}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 disabled:from-gray-500 disabled:to-gray-600 text-white py-4 px-6 rounded-2xl font-semibold transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2"
            >
              {onlineStatus === 'connecting' ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Connecting...
                </>
              ) : (
                <>
                  <FaPlay />
                  Start Game with {foundPlayer}
                </>
              )}
            </button>
          </div>
        )}

        {/* Connection Status */}
        {onlineStatus !== 'disconnected' && (
          <div className="mt-4 text-center">
            <div className="flex items-center justify-center gap-2">
              <span className="text-2xl">{getStatusIcon(onlineStatus)}</span>
              <span className={`font-semibold ${getStatusColor(onlineStatus)}`}>
                {onlineStatus === 'searching' && 'Searching for player...'}
                {onlineStatus === 'found' && 'Player found! Ready to connect.'}
                {onlineStatus === 'connecting' && 'Connecting to game...'}
                {onlineStatus === 'connected' && 'Connected! Starting game...'}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OnlineGame; 