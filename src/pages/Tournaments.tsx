import { useState } from 'react';
import { FaArrowLeft, FaTrophy, FaUsers, FaCrown, FaMedal, FaCalendarAlt, FaCoins } from 'react-icons/fa';
import { useNavigate } from 'react-router';

const tournaments = [
  {
    id: '1',
    name: 'Spring Championship 2024',
    status: 'active',
    startDate: '2024-03-15',
    endDate: '2024-03-20',
    participants: 16,
    maxParticipants: 32,
    prize: '$500',
    entryFee: 10,
    type: 'single',
    featured: true,
    description: 'The biggest tournament of the spring season! Compete for glory and prizes.'
  },
  {
    id: '2',
    name: 'Weekly Challenge',
    status: 'upcoming',
    startDate: '2024-03-25',
    endDate: '2024-03-26',
    participants: 8,
    maxParticipants: 16,
    prize: '$100',
    entryFee: 5,
    type: 'double',
    featured: false,
    description: 'Weekly tournament for all skill levels.'
  },
  {
    id: '3',
    name: 'Elite Masters Cup',
    status: 'completed',
    startDate: '2024-02-10',
    endDate: '2024-02-15',
    participants: 8,
    maxParticipants: 8,
    prize: '$1000',
    entryFee: 25,
    type: 'round-robin',
    featured: false,
    description: 'Invitation-only tournament for top players.',
    winner: 'Alex Chen',
    runnerUp: 'Sarah Kim',
    thirdPlace: 'Mike Johnson'
  }
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'active':
      return <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-semibold animate-pulse">Active</span>;
    case 'upcoming':
      return <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-xs font-semibold">Upcoming</span>;
    case 'completed':
      return <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-xs font-semibold">Completed</span>;
    default:
      return null;
  }
};

const getTypeBadge = (type: string) => {
  switch (type) {
    case 'single': return <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-2 py-0.5 rounded-full text-xs font-semibold">Single Elimination</span>;
    case 'double': return <span className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-2 py-0.5 rounded-full text-xs font-semibold">Double Elimination</span>;
    case 'round-robin': return <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-2 py-0.5 rounded-full text-xs font-semibold">Round Robin</span>;
    default: return null;
  }
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

const Tournaments = () => {
  const navigate = useNavigate();
  const [selectedTournament, setSelectedTournament] = useState<string | null>(null);

  const featured = tournaments.find(t => t.featured);
  const others = tournaments.filter(t => !t.featured);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="container mx-auto px-4 py-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button 
            onClick={() => navigate('/')} 
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20"
          >
            <FaArrowLeft />
            <span className="hidden sm:inline">Back to Menu</span>
          </button>
          <div className="text-center flex-1">
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">Tournaments</h1>
            <p className="text-white/60 text-xs sm:text-sm">Compete, win, and climb the ranks!</p>
          </div>
          <div className="w-16"></div>
        </div>

        {/* Featured Tournament Banner */}
        {featured && (
          <div className="relative mb-10 rounded-3xl overflow-hidden shadow-xl bg-gradient-to-r from-yellow-400/30 via-orange-400/20 to-pink-400/20 border-2 border-yellow-400/30 animate-fade-in">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 to-pink-400/10 pointer-events-none" />
            <div className="flex flex-col md:flex-row items-center gap-6 p-8 relative z-10">
              <div className="flex-shrink-0 flex flex-col items-center">
                <div className="w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-4xl shadow-lg animate-bounce">
                  <FaTrophy className="text-white" />
                </div>
                <div className="mt-2">{getStatusBadge(featured.status)}</div>
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 flex items-center gap-2">
                  {featured.name}
                  {getTypeBadge(featured.type)}
                </h2>
                <p className="text-white/80 mb-2 text-sm sm:text-base">{featured.description}</p>
                <div className="flex flex-wrap gap-4 text-white/80 text-xs sm:text-sm mb-2">
                  <span className="flex items-center gap-1"><FaCalendarAlt /> {formatDate(featured.startDate)} - {formatDate(featured.endDate)}</span>
                  <span className="flex items-center gap-1"><FaUsers /> {featured.participants}/{featured.maxParticipants} players</span>
                  <span className="flex items-center gap-1"><FaCoins /> Entry: ${featured.entryFee}</span>
                  <span className="flex items-center gap-1 text-green-400 font-semibold"><FaTrophy /> {featured.prize}</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2 mb-2">
                  <div
                    className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full transition-all duration-300 animate-pulse"
                    style={{ width: `${(featured.participants / featured.maxParticipants) * 100}%` }}
                  ></div>
                </div>
                <button
                  className="mt-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg transition-all duration-200 animate-fade-in"
                >
                  Join Tournament
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Other Tournaments */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {others.map((tournament) => (
            <div
              key={tournament.id}
              className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/20 shadow-lg hover:bg-white/20 transition-all duration-300 cursor-pointer animate-fade-in"
              onClick={() => setSelectedTournament(tournament.id)}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <FaTrophy className="text-yellow-400 text-xl" />
                  <span className="text-lg font-bold text-white">{tournament.name}</span>
                </div>
                {getStatusBadge(tournament.status)}
              </div>
              <div className="mb-2 text-white/80 text-sm flex flex-wrap gap-2">
                {getTypeBadge(tournament.type)}
                <span className="flex items-center gap-1"><FaCalendarAlt /> {formatDate(tournament.startDate)}</span>
                <span className="flex items-center gap-1"><FaUsers /> {tournament.participants}/{tournament.maxParticipants}</span>
                <span className="flex items-center gap-1 text-green-400 font-semibold"><FaTrophy /> {tournament.prize}</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2 mb-2">
                <div
                  className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(tournament.participants / tournament.maxParticipants) * 100}%` }}
                ></div>
              </div>
              <p className="text-white/60 text-xs mb-2 line-clamp-2">{tournament.description}</p>
              <button
                className="w-full mt-2 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white py-2 rounded-xl font-semibold shadow transition-all duration-200"
              >
                {tournament.status === 'upcoming' ? 'Pre-register' : tournament.status === 'active' ? 'Join Now' : 'View Results'}
              </button>
            </div>
          ))}
        </div>

        {/* Tournament Details Modal */}
        {selectedTournament && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 max-w-lg w-full shadow-2xl relative">
              <button
                onClick={() => setSelectedTournament(null)}
                className="absolute top-4 right-4 text-white/60 hover:text-white text-2xl"
              >
                ×
              </button>
              {(() => {
                const t = tournaments.find(t => t.id === selectedTournament);
                if (!t) return null;
                return (
                  <>
                    <div className="flex items-center gap-3 mb-4">
                      <FaTrophy className="text-yellow-400 text-2xl" />
                      <h2 className="text-xl font-bold text-white">{t.name}</h2>
                      {getStatusBadge(t.status)}
                    </div>
                    <div className="mb-2 text-white/80 text-sm flex flex-wrap gap-2">
                      {getTypeBadge(t.type)}
                      <span className="flex items-center gap-1"><FaCalendarAlt /> {formatDate(t.startDate)} - {formatDate(t.endDate)}</span>
                      <span className="flex items-center gap-1"><FaUsers /> {t.participants}/{t.maxParticipants}</span>
                      <span className="flex items-center gap-1 text-green-400 font-semibold"><FaTrophy /> {t.prize}</span>
                      <span className="flex items-center gap-1"><FaCoins /> Entry: ${t.entryFee}</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2 mb-4">
                      <div
                        className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(t.participants / t.maxParticipants) * 100}%` }}
                      ></div>
                    </div>
                    <p className="text-white/80 mb-4">{t.description}</p>
                    {t.status === 'completed' && t.winner && (
                      <div className="mb-4">
                        <div className="text-center text-sm text-white/60 mb-2">Winners</div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <FaCrown className="text-yellow-400 text-sm" />
                            <span className="text-white text-sm">{t.winner}</span>
                          </div>
                          {t.runnerUp && (
                            <div className="flex items-center gap-2">
                              <FaMedal className="text-gray-400 text-sm" />
                              <span className="text-white/80 text-sm">{t.runnerUp}</span>
                            </div>
                          )}
                          {t.thirdPlace && (
                            <div className="flex items-center gap-2">
                              <FaMedal className="text-orange-400 text-sm" />
                              <span className="text-white/60 text-sm">{t.thirdPlace}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                    <button
                      className="w-full mt-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white py-3 rounded-2xl font-semibold shadow transition-all duration-200"
                    >
                      {t.status === 'upcoming' ? 'Pre-register' : t.status === 'active' ? 'Join Tournament' : 'View Results'}
                    </button>
                  </>
                );
              })()}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tournaments; 