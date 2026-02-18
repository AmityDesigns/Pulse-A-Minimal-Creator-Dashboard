import { LayoutDashboard, BarChart3, DollarSign, Users, Settings, ChevronLeft, ChevronRight } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

export function Sidebar({ activeTab, setActiveTab, isCollapsed, setIsCollapsed }: SidebarProps) {
  const { colors } = useTheme();
  
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "revenue", label: "Revenue", icon: DollarSign },
    { id: "audience", label: "Audience", icon: Users },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div
      className="flex flex-col p-6 border-r transition-all duration-300"
      style={{
        width: isCollapsed ? '80px' : '280px',
        backgroundColor: colors.card,
        borderColor: '#2A2A3A',
      }}
    >
      {/* Logo */}
      <div className="mb-12 flex items-center justify-between">
        {!isCollapsed && (
          <h1
            className="text-3xl tracking-tight transition-all duration-300 cursor-pointer hover:animate-bounce"
            style={{ 
              color: colors.gradient ? 'transparent' : colors.primary,
              backgroundImage: colors.gradient,
              backgroundClip: colors.gradient ? 'text' : undefined,
              WebkitBackgroundClip: colors.gradient ? 'text' : undefined,
            }}
          >
            Pulse
          </h1>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 rounded-lg transition-all"
          style={{ 
            backgroundColor: `${colors.primary}1a`,
            color: colors.primary,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = `${colors.primary}33`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = `${colors.primary}1a`;
          }}
        >
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all"
              style={{
                backgroundColor: isActive ? colors.primary : 'transparent',
                color: isActive ? colors.text : colors.muted,
                justifyContent: isCollapsed ? 'center' : 'flex-start',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = `${colors.primary}1a`;
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
              title={isCollapsed ? item.label : undefined}
            >
              <Icon size={20} />
              {!isCollapsed && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* User Profile */}
      {!isCollapsed && (
        <div
          className="mt-6 p-4 rounded-xl"
          style={{ backgroundColor: colors.background }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ 
                background: colors.gradient || colors.primary,
              }}
            >
              <span style={{ color: colors.text }}>CP</span>
            </div>
            <div className="flex-1">
              <div style={{ color: colors.text }} className="text-sm">
                Creator Pro
              </div>
              <div style={{ color: colors.muted }} className="text-xs">
                creator@pulse.app
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}