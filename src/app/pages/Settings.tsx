import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { User, Bell, Shield, Palette, Mail, Globe, Check } from 'lucide-react';

export function Settings() {
  const { colors, theme, setTheme } = useTheme();

  // Profile state
  const [profile, setProfile] = useState({
    displayName: 'Creator Pro',
    email: 'creator@pulse.app',
    bio: 'Content creator sharing tips and tricks for aspiring creators.',
  });
  const [profileSaved, setProfileSaved] = useState(false);

  // Notification state
  const [notifications, setNotifications] = useState({
    email: true,
    newSubscribers: true,
    comments: false,
    milestones: false,
  });

  // Privacy state
  const [privacySettings, setPrivacySettings] = useState({
    twoFactor: false,
    publicProfile: true,
    shareAnalytics: false,
  });

  const themes = [
    { id: 'purple', name: 'Purple', color: '#8B5CF6' },
    { id: 'blue', name: 'Blue', color: '#3B82F6' },
    { id: 'green', name: 'Green', color: '#10B981' },
    { id: 'orange', name: 'Orange', color: '#F59E0B' },
    { id: 'sunset', name: 'Sunset', gradient: 'linear-gradient(135deg, #F59E0B 0%, #EF4444 50%, #EC4899 100%)' },
    { id: 'ocean', name: 'Ocean', gradient: 'linear-gradient(135deg, #06B6D4 0%, #3B82F6 50%, #8B5CF6 100%)' },
    { id: 'forest', name: 'Forest', gradient: 'linear-gradient(135deg, #10B981 0%, #059669 50%, #047857 100%)' },
    { id: 'midnight', name: 'Midnight', gradient: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 50%, #A855F7 100%)' },
    { id: 'rose', name: 'Rose', gradient: 'linear-gradient(135deg, #EC4899 0%, #F472B6 50%, #FBBF24 100%)' },
    { id: 'cyber', name: 'Cyber', gradient: 'linear-gradient(135deg, #00D9FF 0%, #7C3AED 50%, #FF0080 100%)' },
  ] as const;

  const handleProfileChange = (field: string, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
    setProfileSaved(false);
  };

  const saveProfile = () => {
    // Simulate saving
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 3000);
  };

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const togglePrivacy = (key: keyof typeof privacySettings) => {
    setPrivacySettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl mb-2" style={{ color: colors.text }}>
          Settings
        </h1>
        <p style={{ color: colors.muted }}>
          Customize your Pulse experience.
        </p>
      </div>

      {/* Theme Customization */}
      <div
        className="rounded-2xl p-6 backdrop-blur-sm"
        style={{
          backgroundColor: colors.card,
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
        }}
      >
        <div className="flex items-center gap-3 mb-6">
          <Palette size={24} style={{ color: colors.primary }} />
          <h3 className="text-xl" style={{ color: colors.text }}>
            Theme
          </h3>
        </div>
        
        <p style={{ color: colors.muted }} className="mb-4">
          Choose your preferred color scheme
        </p>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {themes.map((t) => (
            <button
              key={t.id}
              onClick={() => setTheme(t.id)}
              className="p-6 rounded-xl transition-all relative"
              style={{
                backgroundColor: colors.background,
                border: `2px solid ${theme === t.id ? (t.color || colors.primary) : 'transparent'}`,
                boxShadow: theme === t.id ? `0 0 20px ${t.color || colors.primary}40` : 'none',
              }}
            >
              {theme === t.id && (
                <div
                  className="absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: t.color || colors.primary }}
                >
                  <Check size={14} style={{ color: 'white' }} />
                </div>
              )}
              <div
                className="w-12 h-12 rounded-full mx-auto mb-3"
                style={{ 
                  backgroundColor: t.color,
                  background: t.gradient,
                }}
              />
              <div style={{ color: colors.text }} className="text-sm">
                {t.name}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Profile Settings */}
      <div
        className="rounded-2xl p-6 backdrop-blur-sm"
        style={{
          backgroundColor: colors.card,
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
        }}
      >
        <div className="flex items-center gap-3 mb-6">
          <User size={24} style={{ color: colors.primary }} />
          <h3 className="text-xl" style={{ color: colors.text }}>
            Profile
          </h3>
        </div>

        <div className="space-y-4">
          <div>
            <label style={{ color: colors.muted }} className="text-sm block mb-2">
              Display Name
            </label>
            <input
              type="text"
              value={profile.displayName}
              onChange={(e) => handleProfileChange('displayName', e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-none outline-none"
              style={{
                backgroundColor: colors.background,
                color: colors.text,
              }}
            />
          </div>

          <div>
            <label style={{ color: colors.muted }} className="text-sm block mb-2">
              Email
            </label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) => handleProfileChange('email', e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-none outline-none"
              style={{
                backgroundColor: colors.background,
                color: colors.text,
              }}
            />
          </div>

          <div>
            <label style={{ color: colors.muted }} className="text-sm block mb-2">
              Bio
            </label>
            <textarea
              value={profile.bio}
              onChange={(e) => handleProfileChange('bio', e.target.value)}
              rows={3}
              className="w-full px-4 py-3 rounded-xl border-none outline-none resize-none"
              style={{
                backgroundColor: colors.background,
                color: colors.text,
              }}
            />
          </div>

          <button
            onClick={saveProfile}
            className="px-6 py-3 rounded-xl transition-all flex items-center gap-2"
            style={{
              background: colors.gradient || colors.primary,
              color: colors.text,
              boxShadow: `0 0 20px ${colors.primary}40`,
            }}
          >
            {profileSaved && <Check size={16} />}
            {profileSaved ? 'Saved!' : 'Save Profile'}
          </button>
        </div>
      </div>

      {/* Notifications */}
      <div
        className="rounded-2xl p-6 backdrop-blur-sm"
        style={{
          backgroundColor: colors.card,
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
        }}
      >
        <div className="flex items-center gap-3 mb-6">
          <Bell size={24} style={{ color: colors.primary }} />
          <h3 className="text-xl" style={{ color: colors.text }}>
            Notifications
          </h3>
        </div>

        <div className="space-y-4">
          {[
            { key: 'email' as const, label: 'Email notifications', description: 'Receive email updates about your content' },
            { key: 'newSubscribers' as const, label: 'New subscribers', description: 'Get notified when someone subscribes' },
            { key: 'comments' as const, label: 'Comments', description: 'Alerts for new comments on your videos' },
            { key: 'milestones' as const, label: 'Milestones', description: 'Celebrate when you hit viewer milestones' },
          ].map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between p-4 rounded-xl"
              style={{ backgroundColor: colors.background }}
            >
              <div>
                <div style={{ color: colors.text }} className="text-sm mb-1">
                  {item.label}
                </div>
                <div style={{ color: colors.muted }} className="text-xs">
                  {item.description}
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications[item.key]}
                  onChange={() => toggleNotification(item.key)}
                  className="sr-only peer"
                />
                <div
                  className="w-11 h-6 rounded-full peer transition-all"
                  style={{
                    backgroundColor: notifications[item.key] ? colors.primary : '#374151',
                  }}
                >
                  <div
                    className="absolute top-[2px] bg-white rounded-full h-5 w-5 transition-all"
                    style={{
                      left: notifications[item.key] ? 'calc(100% - 22px)' : '2px',
                    }}
                  />
                </div>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Privacy & Security */}
      <div
        className="rounded-2xl p-6 backdrop-blur-sm"
        style={{
          backgroundColor: colors.card,
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
        }}
      >
        <div className="flex items-center gap-3 mb-6">
          <Shield size={24} style={{ color: colors.primary }} />
          <h3 className="text-xl" style={{ color: colors.text }}>
            Privacy & Security
          </h3>
        </div>

        <div className="space-y-4">
          {[
            { key: 'twoFactor' as const, icon: Shield, label: 'Two-Factor Authentication', description: 'Add an extra layer of security' },
            { key: 'publicProfile' as const, icon: Globe, label: 'Public Profile', description: 'Make your profile visible to everyone' },
            { key: 'shareAnalytics' as const, icon: Mail, label: 'Share Analytics', description: 'Allow analytics data sharing with partners' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.key}
                className="flex items-center justify-between p-4 rounded-xl"
                style={{ backgroundColor: colors.background }}
              >
                <div className="flex items-center gap-3 flex-1">
                  <Icon size={20} style={{ color: colors.primary }} />
                  <div>
                    <div style={{ color: colors.text }} className="text-sm mb-1">
                      {item.label}
                    </div>
                    <div style={{ color: colors.muted }} className="text-xs">
                      {item.description}
                    </div>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={privacySettings[item.key]}
                    onChange={() => togglePrivacy(item.key)}
                    className="sr-only peer"
                  />
                  <div
                    className="w-11 h-6 rounded-full peer transition-all"
                    style={{
                      backgroundColor: privacySettings[item.key] ? colors.primary : '#374151',
                    }}
                  >
                    <div
                      className="absolute top-[2px] bg-white rounded-full h-5 w-5 transition-all"
                      style={{
                        left: privacySettings[item.key] ? 'calc(100% - 22px)' : '2px',
                      }}
                    />
                  </div>
                </label>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
