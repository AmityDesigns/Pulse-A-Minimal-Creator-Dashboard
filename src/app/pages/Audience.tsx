import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { useTheme } from '../context/ThemeContext';
import { Users, Globe, Clock, UserPlus } from 'lucide-react';

const ageData = [
  { name: '13-17', value: 120 },
  { name: '18-24', value: 450 },
  { name: '25-34', value: 680 },
  { name: '35-44', value: 320 },
  { name: '45+', value: 180 },
];

const countryData = [
  { country: 'United States', viewers: 12500 },
  { country: 'United Kingdom', viewers: 8200 },
  { country: 'Canada', viewers: 6800 },
  { country: 'Australia', viewers: 5200 },
  { country: 'Germany', viewers: 4100 },
];

const genderData = [
  { name: 'Male', value: 58 },
  { name: 'Female', value: 40 },
  { name: 'Other', value: 2 },
];

export function Audience() {
  const { colors } = useTheme();

  const COLORS = [colors.primary, '#EC4899', '#F59E0B', '#10B981', '#3B82F6'];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl mb-2" style={{ color: colors.text }}>
          Audience Insights
        </h1>
        <p style={{ color: colors.muted }}>
          Understand who's watching your content.
        </p>
      </div>

      {/* Audience Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {[
          { icon: Users, label: 'Total Audience', value: '45.2K', change: '+8.3%' },
          { icon: UserPlus, label: 'New This Month', value: '3,420', change: '+12.1%' },
          { icon: Globe, label: 'Countries', value: '127', change: '+5' },
          { icon: Clock, label: 'Avg. Session', value: '12:34', change: '+2:15' },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              className="rounded-2xl p-6 backdrop-blur-sm"
              style={{
                backgroundColor: colors.card,
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
              }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="p-2 rounded-lg"
                  style={{ backgroundColor: `${colors.primary}33` }}
                >
                  <Icon size={24} style={{ color: colors.primary }} />
                </div>
                <span style={{ color: colors.muted }} className="text-sm">{stat.label}</span>
              </div>
              <div style={{ color: colors.text }} className="text-3xl mb-2">
                {stat.value}
              </div>
              <div className="text-sm" style={{ color: '#10B981' }}>
                {stat.change}
              </div>
            </div>
          );
        })}
      </div>

      {/* Demographics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Age Distribution */}
        <div
          className="rounded-2xl p-6 backdrop-blur-sm"
          style={{
            backgroundColor: colors.card,
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
          }}
        >
          <h3 className="text-xl mb-6" style={{ color: colors.text }}>
            Age Distribution
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={ageData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2A2A3A" />
              <XAxis dataKey="name" stroke={colors.muted} style={{ fontSize: '12px' }} />
              <YAxis stroke={colors.muted} style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: colors.card,
                  border: '1px solid #2A2A3A',
                  borderRadius: '8px',
                  color: colors.text,
                }}
              />
              <Bar dataKey="value" fill={colors.primary} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Gender Distribution */}
        <div
          className="rounded-2xl p-6 backdrop-blur-sm"
          style={{
            backgroundColor: colors.card,
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
          }}
        >
          <h3 className="text-xl mb-6" style={{ color: colors.text }}>
            Gender Distribution
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={genderData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name}: ${entry.value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {genderData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: colors.card,
                  border: '1px solid #2A2A3A',
                  borderRadius: '8px',
                  color: colors.text,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Countries */}
      <div
        className="rounded-2xl p-6 backdrop-blur-sm"
        style={{
          backgroundColor: colors.card,
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
        }}
      >
        <h3 className="text-xl mb-6" style={{ color: colors.text }}>
          Top Countries
        </h3>
        <div className="space-y-4">
          {countryData.map((item, i) => {
            const maxViewers = Math.max(...countryData.map(d => d.viewers));
            const percentage = (item.viewers / maxViewers) * 100;
            
            return (
              <div key={i}>
                <div className="flex justify-between mb-2">
                  <span style={{ color: colors.text }} className="text-sm">
                    {i + 1}. {item.country}
                  </span>
                  <span style={{ color: colors.muted }} className="text-sm">
                    {item.viewers.toLocaleString()} viewers
                  </span>
                </div>
                <div className="w-full rounded-full h-2" style={{ backgroundColor: colors.background }}>
                  <div
                    className="h-2 rounded-full transition-all"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: colors.primary,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Viewer Retention */}
      <div
        className="rounded-2xl p-6 backdrop-blur-sm"
        style={{
          backgroundColor: colors.card,
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
        }}
      >
        <h3 className="text-xl mb-6" style={{ color: colors.text }}>
          Subscriber Growth
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { period: 'Last 7 Days', count: '+892', color: colors.primary },
            { period: 'Last 30 Days', count: '+3,420', color: '#EC4899' },
            { period: 'Last 90 Days', count: '+9,150', color: '#F59E0B' },
            { period: 'Last Year', count: '+38,240', color: '#10B981' },
          ].map((item, i) => (
            <div
              key={i}
              className="p-4 rounded-xl text-center"
              style={{ backgroundColor: colors.background }}
            >
              <div style={{ color: colors.muted }} className="text-xs mb-2">
                {item.period}
              </div>
              <div className="text-2xl" style={{ color: item.color }}>
                {item.count}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
