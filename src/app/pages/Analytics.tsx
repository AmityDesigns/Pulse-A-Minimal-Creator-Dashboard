import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useTheme } from '../context/ThemeContext';
import { TrendingUp, Users, Clock, MousePointer } from 'lucide-react';

const engagementData = [
  { name: 'Mon', likes: 4000, comments: 2400, shares: 1200 },
  { name: 'Tue', likes: 3000, comments: 1398, shares: 2210 },
  { name: 'Wed', likes: 2000, comments: 9800, shares: 2290 },
  { name: 'Thu', likes: 2780, comments: 3908, shares: 2000 },
  { name: 'Fri', likes: 1890, comments: 4800, shares: 2181 },
  { name: 'Sat', likes: 2390, comments: 3800, shares: 2500 },
  { name: 'Sun', likes: 3490, comments: 4300, shares: 2100 },
];

const trafficSourceData = [
  { name: 'Direct', value: 400 },
  { name: 'Social Media', value: 300 },
  { name: 'Search', value: 300 },
  { name: 'Referral', value: 200 },
];

export function Analytics() {
  const { colors } = useTheme();

  const COLORS = [colors.primary, '#EC4899', '#F59E0B', '#10B981'];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl mb-2" style={{ color: colors.text }}>
          Analytics Overview
        </h1>
        <p style={{ color: colors.muted }}>
          Deep dive into your content performance.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {[
          { icon: TrendingUp, label: 'Avg. Views per Video', value: '12.5K', color: colors.primary },
          { icon: Clock, label: 'Avg. Watch Time', value: '8:42', color: '#EC4899' },
          { icon: MousePointer, label: 'Click-through Rate', value: '3.2%', color: '#F59E0B' },
          { icon: Users, label: 'Returning Viewers', value: '68%', color: '#10B981' },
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
                <Icon size={24} style={{ color: stat.color }} />
                <span style={{ color: colors.muted }} className="text-sm">{stat.label}</span>
              </div>
              <div style={{ color: colors.text }} className="text-3xl">
                {stat.value}
              </div>
            </div>
          );
        })}
      </div>

      {/* Engagement Chart */}
      <div
        className="rounded-2xl p-6 backdrop-blur-sm"
        style={{
          backgroundColor: colors.card,
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
        }}
      >
        <h3 className="text-xl mb-6" style={{ color: colors.text }}>
          Engagement Breakdown
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={engagementData}>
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
            <Bar dataKey="likes" fill={colors.primary} />
            <Bar dataKey="comments" fill="#EC4899" />
            <Bar dataKey="shares" fill="#10B981" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Traffic Sources */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div
          className="rounded-2xl p-6 backdrop-blur-sm"
          style={{
            backgroundColor: colors.card,
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
          }}
        >
          <h3 className="text-xl mb-6" style={{ color: colors.text }}>
            Traffic Sources
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={trafficSourceData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => entry.name}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {trafficSourceData.map((entry, index) => (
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

        <div
          className="rounded-2xl p-6 backdrop-blur-sm"
          style={{
            backgroundColor: colors.card,
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
          }}
        >
          <h3 className="text-xl mb-6" style={{ color: colors.text }}>
            Top Performing Content
          </h3>
          <div className="space-y-4">
            {[
              { title: 'How to Start a YouTube Channel', views: '45K', engagement: '4.2%' },
              { title: 'My Morning Routine as a Creator', views: '38K', engagement: '5.1%' },
              { title: 'Best Camera for Content Creation', views: '32K', engagement: '3.8%' },
              { title: 'Editing Tutorial for Beginners', views: '28K', engagement: '4.5%' },
            ].map((video, i) => (
              <div
                key={i}
                className="p-4 rounded-xl"
                style={{ backgroundColor: colors.background }}
              >
                <div style={{ color: colors.text }} className="text-sm mb-2">
                  {video.title}
                </div>
                <div className="flex gap-4 text-xs" style={{ color: colors.muted }}>
                  <span>{video.views} views</span>
                  <span>{video.engagement} engagement</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
