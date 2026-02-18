import { LucideIcon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  change: string;
  isPositive: boolean;
}

export function StatCard({ icon: Icon, label, value, change, isPositive }: StatCardProps) {
  const { colors } = useTheme();
  
  return (
    <div
      className="rounded-2xl p-6 backdrop-blur-sm transition-all cursor-pointer"
      style={{
        backgroundColor: colors.card,
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `0 8px 30px ${colors.primary}40`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
      }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div
          className="p-2 rounded-lg"
          style={{ backgroundColor: `${colors.primary}33` }}
        >
          <Icon size={24} style={{ color: colors.primary }} />
        </div>
        <span style={{ color: colors.muted }}>{label}</span>
      </div>

      <div style={{ color: colors.text }} className="text-4xl mb-2">
        {value}
      </div>

      <div
        className="text-sm"
        style={{ color: isPositive ? '#10B981' : '#EF4444' }}
      >
        {change}
      </div>
    </div>
  );
}