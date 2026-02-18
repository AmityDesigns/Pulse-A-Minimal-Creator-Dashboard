import { Link } from "react-router";
import { BarChart3, TrendingUp, Users, DollarSign } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export function Landing() {
  const { colors } = useTheme();

  const scrollToDemo = () => {
    const demoSection = document.getElementById('demo-section');
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: colors.background }}>
      {/* Hero Section */}
      <div className="container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Text content */}
          <div className="space-y-8">
            <h1 
              className="text-6xl lg:text-7xl tracking-tight"
              style={{ color: '#E5E7EB' }}
            >
              All Your Content Stats.{' '}
              <span style={{ color: '#8B5CF6' }}>One Place.</span>
            </h1>
            
            <p 
              className="text-xl"
              style={{ color: '#9CA3AF' }}
            >
              Track your creator journey with beautiful insights. 
              Simple, powerful, and designed for focus.
            </p>

            <div className="flex gap-4">
              <Link to="/dashboard">
                <button
                  className="px-8 py-4 rounded-xl transition-all hover:scale-105"
                  style={{
                    backgroundColor: '#8B5CF6',
                    color: '#E5E7EB',
                    boxShadow: '0 0 30px rgba(139, 92, 246, 0.3)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 0 40px rgba(139, 92, 246, 0.5)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '0 0 30px rgba(139, 92, 246, 0.3)';
                  }}
                >
                  Get Started
                </button>
              </Link>
              
              <button
                className="px-8 py-4 rounded-xl border-2 transition-all hover:scale-105"
                style={{
                  borderColor: colors.primary,
                  color: colors.primary,
                  backgroundColor: 'transparent',
                }}
                onClick={scrollToDemo}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = `${colors.primary}1a`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                View Demo
              </button>
            </div>
          </div>

          {/* Right side - Mock dashboard preview */}
          <div className="relative" id="demo-section">
            <div
              className="rounded-2xl p-6 backdrop-blur-sm"
              style={{
                backgroundColor: colors.card,
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
              }}
            >
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div
                  className="p-4 rounded-xl"
                  style={{ backgroundColor: colors.background }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp size={20} style={{ color: colors.primary }} />
                    <span style={{ color: colors.muted }} className="text-sm">Views</span>
                  </div>
                  <div style={{ color: colors.text }} className="text-2xl">1.2M</div>
                  <div style={{ color: '#10B981' }} className="text-sm">+12.5%</div>
                </div>
                
                <div
                  className="p-4 rounded-xl"
                  style={{ backgroundColor: colors.background }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Users size={20} style={{ color: colors.primary }} />
                    <span style={{ color: colors.muted }} className="text-sm">Subscribers</span>
                  </div>
                  <div style={{ color: colors.text }} className="text-2xl">45.2K</div>
                  <div style={{ color: '#10B981' }} className="text-sm">+8.3%</div>
                </div>
              </div>

              <div
                className="h-32 rounded-xl flex items-end gap-1 p-4"
                style={{ backgroundColor: colors.background }}
              >
                {[40, 60, 45, 80, 65, 90, 75, 95].map((height, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t"
                    style={{
                      height: `${height}%`,
                      backgroundColor: colors.primary,
                      opacity: 0.7,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Glow effect */}
            <div
              className="absolute inset-0 -z-10 blur-3xl opacity-30"
              style={{
                background: `radial-gradient(circle, ${colors.primary} 0%, transparent 70%)`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}