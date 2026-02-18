import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { useTheme } from '../context/ThemeContext';
import { DollarSign, TrendingUp, CreditCard, Wallet } from 'lucide-react';

const revenueData = [
  { month: 'Jan', revenue: 4200, expenses: 1200 },
  { month: 'Feb', revenue: 5100, expenses: 1400 },
  { month: 'Mar', revenue: 4800, expenses: 1300 },
  { month: 'Apr', revenue: 6200, expenses: 1500 },
  { month: 'May', revenue: 7400, expenses: 1600 },
  { month: 'Jun', revenue: 6800, expenses: 1450 },
  { month: 'Jul', revenue: 8200, expenses: 1700 },
  { month: 'Aug', revenue: 9100, expenses: 1800 },
  { month: 'Sep', revenue: 8500, expenses: 1750 },
  { month: 'Oct', revenue: 9800, expenses: 1900 },
  { month: 'Nov', revenue: 10200, expenses: 2000 },
  { month: 'Dec', revenue: 11500, expenses: 2100 },
];

export function Revenue() {
  const { colors } = useTheme();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl mb-2" style={{ color: colors.text }}>
          Revenue Dashboard
        </h1>
        <p style={{ color: colors.muted }}>
          Track your earnings and financial growth.
        </p>
      </div>

      {/* Revenue Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {[
          { icon: DollarSign, label: 'Total Revenue', value: '$92,700', change: '+23.1%', positive: true },
          { icon: Wallet, label: 'Net Profit', value: '$73,200', change: '+18.5%', positive: true },
          { icon: CreditCard, label: 'Avg. Monthly', value: '$7,725', change: '+12.3%', positive: true },
          { icon: TrendingUp, label: 'Growth Rate', value: '28.4%', change: '+5.2%', positive: true },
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
              <div
                className="text-sm"
                style={{ color: stat.positive ? '#10B981' : '#EF4444' }}
              >
                {stat.change}
              </div>
            </div>
          );
        })}
      </div>

      {/* Revenue Chart */}
      <div
        className="rounded-2xl p-6 backdrop-blur-sm"
        style={{
          backgroundColor: colors.card,
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
        }}
      >
        <h3 className="text-xl mb-6" style={{ color: colors.text }}>
          Revenue vs Expenses
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={revenueData}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={colors.primary} stopOpacity={0.8}/>
                <stop offset="95%" stopColor={colors.primary} stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#EF4444" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#2A2A3A" />
            <XAxis dataKey="month" stroke={colors.muted} style={{ fontSize: '12px' }} />
            <YAxis stroke={colors.muted} style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: colors.card,
                border: '1px solid #2A2A3A',
                borderRadius: '8px',
                color: colors.text,
              }}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke={colors.primary}
              fillOpacity={1}
              fill="url(#colorRevenue)"
            />
            <Area
              type="monotone"
              dataKey="expenses"
              stroke="#EF4444"
              fillOpacity={1}
              fill="url(#colorExpenses)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Revenue Sources */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div
          className="rounded-2xl p-6 backdrop-blur-sm"
          style={{
            backgroundColor: colors.card,
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
          }}
        >
          <h3 className="text-xl mb-6" style={{ color: colors.text }}>
            Revenue Breakdown
          </h3>
          <div className="space-y-4">
            {[
              { source: 'Ad Revenue', amount: '$52,400', percentage: 56 },
              { source: 'Sponsorships', amount: '$28,200', percentage: 30 },
              { source: 'Merchandise', amount: '$8,100', percentage: 9 },
              { source: 'Other', amount: '$4,000', percentage: 5 },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex justify-between mb-2">
                  <span style={{ color: colors.text }} className="text-sm">{item.source}</span>
                  <span style={{ color: colors.text }} className="text-sm">{item.amount}</span>
                </div>
                <div className="w-full rounded-full h-2" style={{ backgroundColor: colors.background }}>
                  <div
                    className="h-2 rounded-full"
                    style={{
                      width: `${item.percentage}%`,
                      backgroundColor: colors.primary,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="rounded-2xl p-6 backdrop-blur-sm"
          style={{
            backgroundColor: colors.card,
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
          }}
        >
          <h3 className="text-xl mb-6" style={{ color: colors.text }}>
            Recent Transactions
          </h3>
          <div className="space-y-4">
            {[
              { date: 'Feb 15, 2026', description: 'YouTube Ad Revenue', amount: '+$1,240' },
              { date: 'Feb 12, 2026', description: 'Brand Sponsorship - TechCo', amount: '+$5,000' },
              { date: 'Feb 10, 2026', description: 'Merch Sales', amount: '+$420' },
              { date: 'Feb 8, 2026', description: 'Equipment Purchase', amount: '-$850' },
              { date: 'Feb 5, 2026', description: 'Software Subscription', amount: '-$99' },
            ].map((transaction, i) => (
              <div
                key={i}
                className="p-4 rounded-xl"
                style={{ backgroundColor: colors.background }}
              >
                <div className="flex justify-between items-start mb-1">
                  <span style={{ color: colors.text }} className="text-sm">
                    {transaction.description}
                  </span>
                  <span
                    className="text-sm"
                    style={{
                      color: transaction.amount.startsWith('+') ? '#10B981' : '#EF4444',
                    }}
                  >
                    {transaction.amount}
                  </span>
                </div>
                <div style={{ color: colors.muted }} className="text-xs">
                  {transaction.date}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
