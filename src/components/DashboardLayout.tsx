import React from 'react';
import { useAuth } from '../AuthContext';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  Megaphone, 
  History, 
  Settings, 
  LogOut,
  Menu,
  X,
  Bell,
  Search
} from 'lucide-react';

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  onClick: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon: Icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
      active 
        ? 'bg-[#5A5A40] text-white shadow-lg shadow-[#5A5A40]/20' 
        : 'text-[#5A5A40]/60 hover:bg-[#5A5A40]/5 hover:text-[#5A5A40]'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </button>
);

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const DashboardLayout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const { user, logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  const menuItems = {
    admin: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'users', label: 'Manage Users', icon: Users },
      { id: 'courses', label: 'Manage Courses', icon: BookOpen },
      { id: 'announcements', label: 'Announcements', icon: Megaphone },
      { id: 'logs', label: 'Activity Logs', icon: History },
      { id: 'settings', label: 'Settings', icon: Settings },
    ],
    instructor: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'classes', label: 'My Classes', icon: BookOpen },
      { id: 'announcements', label: 'Class Announcements', icon: Megaphone },
      { id: 'messages', label: 'Messages', icon: Bell },
      { id: 'settings', label: 'Settings', icon: Settings },
    ],
    student: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'classes', label: 'My Classes', icon: BookOpen },
      { id: 'announcements', label: 'Announcements', icon: Megaphone },
      { id: 'messages', label: 'Messages', icon: Bell },
      { id: 'settings', label: 'Settings', icon: Settings },
    ]
  };

  const currentMenuItems = user ? menuItems[user.role] : [];

  return (
    <div className="min-h-screen bg-[#F5F5F0] flex font-sans">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 w-64 bg-white border-r border-black/5 z-50 transition-transform duration-300 lg:relative lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center gap-3 mb-10 px-2">
            <div className="w-10 h-10 bg-[#5A5A40] rounded-xl flex items-center justify-center">
              <BookOpen className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl font-serif font-bold text-[#1a1a1a]">cLMS</h1>
          </div>

          <nav className="flex-1 space-y-2">
            {currentMenuItems.map((item) => (
              <SidebarItem
                key={item.id}
                icon={item.icon}
                label={item.label}
                active={activeTab === item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsSidebarOpen(false);
                }}
              />
            ))}
          </nav>

          <div className="pt-6 border-t border-black/5">
            <button
              onClick={logout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all"
            >
              <LogOut size={20} />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-20 bg-white border-bottom border-black/5 px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button 
              className="lg:hidden p-2 hover:bg-black/5 rounded-lg"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>
            <div className="hidden md:flex items-center bg-[#F5F5F0] px-4 py-2 rounded-xl border border-black/5 w-64">
              <Search size={18} className="text-[#5A5A40]/40" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-transparent border-none focus:ring-0 text-sm ml-2 w-full"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-black/5 rounded-lg relative">
              <Bell size={20} className="text-[#5A5A40]/60" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-black/5">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-[#1a1a1a]">{user?.name}</p>
                <p className="text-xs text-[#5A5A40]/60 capitalize">{user?.role}</p>
              </div>
              <div className="w-10 h-10 bg-[#5A5A40]/10 rounded-full flex items-center justify-center border border-[#5A5A40]/20">
                <Users size={20} className="text-[#5A5A40]" />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6 lg:p-10 max-w-7xl mx-auto w-full">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {children}
          </motion.div>
        </div>
      </main>
    </div>
  );
};
