import { useState } from "react";
import { Sidebar } from "../components/Sidebar";
import { StatCard } from "../components/StatCard";
import { DashboardGraph } from "../components/DashboardGraph";
import { ActivityPanel } from "../components/ActivityPanel";
import { Analytics } from "./Analytics";
import { Revenue } from "./Revenue";
import { Audience } from "./Audience";
import { Settings } from "./Settings";
import { Eye, Users, DollarSign, Heart } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export function DashboardLayout() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { colors } = useTheme();

  const renderContent = () => {
    switch (activeTab) {
      case 'analytics':
        return <Analytics />;
      case 'revenue':
        return <Revenue />;
      case 'audience':
        return <Audience />;
      case 'settings':
        return <Settings />;
      default:
        return (
          <>
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl mb-2" style={{ color: colors.text }}>
                Welcome back 👋
              </h1>
              <p style={{ color: colors.muted }}>
                Here's what's happening with your content today.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
              <StatCard
                icon={Eye}
                label="Total Views"
                value="1.2M"
                change="+12.5%"
                isPositive={true}
              />
              <StatCard
                icon={Users}
                label="Subscribers"
                value="45.2K"
                change="+8.3%"
                isPositive={true}
              />
              <StatCard
                icon={DollarSign}
                label="Revenue"
                value="$8,420"
                change="+23.1%"
                isPositive={true}
              />
              <StatCard
                icon={Heart}
                label="Engagement Rate"
                value="4.8%"
                change="-1.2%"
                isPositive={false}
              />
            </div>

            {/* Graph and Activity Section */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2">
                <DashboardGraph />
              </div>
              <div>
                <ActivityPanel />
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: colors.background }}>
      {/* Sidebar */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
      />

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-auto">
        {renderContent()}
      </div>
    </div>
  );
}