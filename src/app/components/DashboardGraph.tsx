import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useTheme } from '../context/ThemeContext';

const weeklyData = [
  { name: 'Mon', views: 4200 },
  { name: 'Tue', views: 3800 },
  { name: 'Wed', views: 5200 },
  { name: 'Thu', views: 4800 },
  { name: 'Fri', views: 6200 },
  { name: 'Sat', views: 7800 },
  { name: 'Sun', views: 8500 },
];

const monthlyData = [
  { name: 'Week 1', views: 24000 },
  { name: 'Week 2', views: 28000 },
  { name: 'Week 3', views: 32000 },
  { name: 'Week 4', views: 38000 },
];

const yearlyData = [
  { name: 'Jan', views: 4000 },
  { name: 'Feb', views: 3000 },
  { name: 'Mar', views: 5000 },
  { name: 'Apr', views: 2780 },
  { name: 'May', views: 6890 },
  { name: 'Jun', views: 4390 },
  { name: 'Jul', views: 8000 },
  { name: 'Aug', views: 7200 },
  { name: 'Sep', views: 9500 },
  { name: 'Oct', views: 8100 },
  { name: 'Nov', views: 10500 },
  { name: 'Dec', views: 12000 },
];

type TimePeriod = 'weekly' | 'monthly' | 'yearly';

export function DashboardGraph() {
  const { colors } = useTheme();
  const [timePeriod, setTimePeriod] = useState<TimePeriod>('monthly');

  const dataMap = {
    weekly: weeklyData,
    monthly: monthlyData,
    yearly: yearlyData,
  };

  const data = dataMap[timePeriod];

  return (
    <div
      className="rounded-2xl p-6 backdrop-blur-sm"
      style={{
        backgroundColor: colors.card,
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
      }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl" style={{ color: colors.text }}>
          Views Over Time
        </h3>

        <div className="flex gap-2">
          {(['weekly', 'monthly', 'yearly'] as TimePeriod[]).map((period) => (
            <button
              key={period}
              onClick={() => setTimePeriod(period)}
              className="px-4 py-2 rounded-lg text-sm transition-all capitalize"
              style={{
                backgroundColor: timePeriod === period ? colors.primary : colors.background,
                color: timePeriod === period ? colors.text : colors.muted,
              }}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2A2A3A" />
          <XAxis 
            dataKey="name" 
            stroke={colors.muted}
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            stroke={colors.muted}
            style={{ fontSize: '12px' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: colors.card,
              border: '1px solid #2A2A3A',
              borderRadius: '8px',
              color: colors.text,
            }}
          />
          <Line
            type="monotone"
            dataKey="views"
            stroke={colors.primary}
            strokeWidth={3}
            dot={{ fill: colors.primary, r: 4 }}
            activeDot={{ r: 6, fill: colors.primary }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}