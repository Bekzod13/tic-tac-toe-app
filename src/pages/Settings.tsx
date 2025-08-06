import { useState } from 'react';
import { ArrowLeft, Crown, Bell, Volume2, VolumeX, Shield, CreditCard, Gift, Cog } from 'lucide-react';
import { useNavigate } from 'react-router';

type Setting = {
  id: string;
  title: string;
  description: string;
  type: 'toggle' | 'select' | 'button';
  value: any;
  options?: string[];
  icon: any;
  isPremium?: boolean;
};

const Settings = () => {
  const navigate = useNavigate();
  const [settings, setSettings] = useState<Setting[]>([
    {
      id: 'notifications',
      title: 'Push Notifications',
      description: 'Receive notifications for games',
      type: 'toggle',
      value: true,
      icon: Bell
    },
    {
      id: 'sound',
      title: 'Sound Effects',
      description: 'Play sound effects during games',
      type: 'toggle',
      value: true,
      icon: Volume2
    },
    {
      id: 'music',
      title: 'Background Music',
      description: 'Play background music',
      type: 'toggle',
      value: false,
      icon: VolumeX
    },
    {
      id: 'privacy',
      title: 'Privacy Settings',
      description: 'Manage your privacy and data settings',
      type: 'button',
      value: null,
      icon: Shield
    },
    {
      id: 'premium',
      title: 'Premium Features',
      description: 'Unlock exclusive avatars and features',
      type: 'button',
      value: null,
      icon: Crown,
      isPremium: true
    },
    {
      id: 'billing',
      title: 'Billing & Subscription',
      description: 'Manage your subscription and payment methods',
      type: 'button',
      value: null,
      icon: CreditCard,
      isPremium: true
    },
    {
      id: 'referrals',
      title: 'Refer Friends',
      description: 'Invite friends and earn rewards',
      type: 'button',
      value: null,
      icon: Gift
    }
  ]);

  const handleToggle = (id: string) => {
    setSettings(prev => prev.map(setting => 
      setting.id === id ? { ...setting, value: !setting.value } : setting
    ));
  };

  const handleButtonClick = (id: string) => {
    switch (id) {
      case 'privacy':
        // Navigate to privacy settings
        break;
      case 'premium':
        // Show premium upgrade modal
        break;
      case 'billing':
        // Navigate to billing
        break;
      case 'referrals':
        // Show referral modal
        break;
    }
  };

  const getIcon = (setting: Setting) => {
    const IconComponent = setting.icon;
    return <IconComponent className="text-lg" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="container mx-auto px-4 py-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button 
            onClick={() => navigate('/profile')}
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20"
          >
            <ArrowLeft />
            <span className="hidden sm:inline">Back to Menu</span>
          </button>
          <div className="text-center">
            <h1 className="text-2xl sm:text-4xl font-bold text-white mb-1">Settings</h1>
            <p className="text-white/60 text-xs sm:text-sm">Customize your experience</p>
          </div>
        </div>

        {/* Settings Sections */}
        <div className="space-y-6">
          {/* Notifications & Sound */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
            <h3 className="text-lg font-bold text-white mb-4">Notifications & Sound</h3>
            <div className="space-y-4">
              {settings.filter(s => ['notifications', 'sound', 'music'].includes(s.id)).map((setting) => (
                <div key={setting.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                      {getIcon(setting)}
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">{setting.title}</div>
                      <div className="text-white/60 text-xs">{setting.description}</div>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={setting.value}
                      onChange={() => handleToggle(setting.id)}
                      className="sr-only peer"
                    />
                    <div className="w-6 h-6 bg-white/20 border-2 border-white/30 rounded-md peer-checked:bg-gradient-to-r peer-checked:from-green-500 peer-checked:to-emerald-500 peer-checked:border-green-400 transition-all duration-200 flex items-center justify-center">
                      <svg 
                        className={`w-4 h-4 text-white transition-opacity duration-200 ${setting.value ? 'opacity-100' : 'opacity-0'}`}
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Account & Privacy */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
            <h3 className="text-lg font-bold text-white mb-4">Account & Privacy</h3>
            <div className="space-y-4">
              {settings.filter(s => ['privacy', 'referrals'].includes(s.id)).map((setting) => (
                <button
                  key={setting.id}
                  onClick={() => handleButtonClick(setting.id)}
                  className="w-full flex items-center justify-between p-3 hover:bg-white/5 rounded-xl transition-all duration-200"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                      {getIcon(setting)}
                    </div>
                    <div className="text-left">
                      <div className="text-white font-semibold text-sm">{setting.title}</div>
                      <div className="text-white/60 text-xs">{setting.description}</div>
                    </div>
                  </div>
                  <div className="text-white/40">
                    <Cog className="text-sm" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Premium Features */}
          <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-lg rounded-2xl p-4 border border-purple-400/30">
            <div className="flex items-center gap-2 mb-4">
              <Crown className="text-purple-400" />
              <h3 className="text-lg font-bold text-white">Premium Features</h3>
            </div>
            <div className="space-y-4">
              {settings.filter(s => s.isPremium).map((setting) => (
                <button
                  key={setting.id}
                  onClick={() => handleButtonClick(setting.id)}
                  className="w-full flex items-center justify-between p-3 hover:bg-white/5 rounded-xl transition-all duration-200"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 min-w-10 min-h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                      {getIcon(setting)}
                    </div>
                    <div className="text-left">
                      <div className="text-white font-semibold text-sm">{setting.title}</div>
                      <div className="text-white/60 text-xs">{setting.description}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-purple-400 text-xs font-semibold">PREMIUM</span>
                    <Cog className="text-white/40 text-sm" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Premium Benefits */}
          <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-lg rounded-2xl p-4 border border-yellow-400/30">
            <h3 className="text-lg font-bold text-white mb-4">Premium Benefits</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-sm">
                  👑
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">Exclusive Avatars</div>
                  <div className="text-white/60 text-xs">Unlock premium avatars</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-sm">
                  🎯
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">Advanced Stats</div>
                  <div className="text-white/60 text-xs">Detailed analytics</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-sm">
                  🏆
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">Priority Support</div>
                  <div className="text-white/60 text-xs">24/7 customer service</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-sm">
                  🎨
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">Custom Themes</div>
                  <div className="text-white/60 text-xs">Personalize your experience</div>
                </div>
              </div>
            </div>
          </div>

          {/* Account Actions */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
            <h3 className="text-lg font-bold text-white mb-4">Account Actions</h3>
            <div className="space-y-3">
              <button className="w-full py-3 px-4 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold rounded-xl transition-all duration-200">
                Export Data
              </button>
              <button className="w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-semibold rounded-xl transition-all duration-200">
                Change Password
              </button>
              <button className="w-full py-3 px-4 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-semibold rounded-xl transition-all duration-200">
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;