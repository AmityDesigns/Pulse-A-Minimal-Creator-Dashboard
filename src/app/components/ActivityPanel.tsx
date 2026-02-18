import { UserPlus, TrendingUp, MessageCircle, Heart } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const activities = [
  {
    id: 1,
    icon: UserPlus,
    title: 'New Subscriber',
    description: 'John Doe subscribed to your channel',
    time: '2 min ago',
  },
  {
    id: 2,
    icon: TrendingUp,
    title: 'Video reached 10K views',
    description: 'Your latest video is trending',
    time: '1 hour ago',
  },
  {
    id: 3,
    icon: MessageCircle,
    title: 'New comment',
    description: 'Someone commented on your video',
    time: '3 hours ago',
  },
  {
    id: 4,
    icon: Heart,
    title: 'Milestone Reached',
    description: 'You hit 50K subscribers!',
    time: '1 day ago',
  },
];

export function ActivityPanel() {
  const { colors } = useTheme();
  
  return (
    <div
      className="rounded-2xl p-6 backdrop-blur-sm h-fit"
      style={{
        backgroundColor: colors.card,
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
      }}
    >
      <h3 className="text-xl mb-6" style={{ color: colors.text }}>
        Recent Activity
      </h3>

      <div className="space-y-4">
        {activities.map((activity) => {
          const Icon = activity.icon;
          return (
            <div
              key={activity.id}
              className="flex gap-3 p-3 rounded-xl transition-all cursor-pointer"
              style={{ backgroundColor: colors.background }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = `${colors.primary}1a`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = colors.background;
              }}
            >
              <div
                className="p-2 rounded-lg h-fit"
                style={{ backgroundColor: `${colors.primary}33` }}
              >
                <Icon size={18} style={{ color: colors.primary }} />
              </div>
              
              <div className="flex-1">
                <div style={{ color: colors.text }} className="text-sm mb-1">
                  {activity.title}
                </div>
                <div style={{ color: colors.muted }} className="text-xs">
                  {activity.description}
                </div>
                <div style={{ color: '#6B7280' }} className="text-xs mt-1">
                  {activity.time}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}