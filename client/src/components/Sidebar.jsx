import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  Sprout, LayoutDashboard, History, Settings, 
  LogOut, Languages, HelpCircle, User, Bell
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [lang, setLang] = useState('EN');

  const navItems = [
    { to: '/dashboard', icon: <LayoutDashboard className="w-5 h-5" />, label: 'Dashboard' },
    { to: '/history', icon: <History className="w-5 h-5" />, label: 'History' },
    { to: '/settings', icon: <Settings className="w-5 h-5" />, label: 'Settings' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="w-80 h-screen bg-white border-r border-slate-100 flex flex-col sticky top-0 hidden md:flex">
      {/* Brand */}
      <div className="p-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-200">
            <Sprout className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-black tracking-tight text-slate-900">AgriSmart</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4 space-y-2">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-4 mb-4">Main Menu</p>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-4 px-4 py-3.5 rounded-2xl font-bold transition-all group ${
                isActive
                  ? 'bg-primary-50 text-primary-600 shadow-sm'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`
            }
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Secondary Actions */}
      <div className="px-4 py-6 space-y-4 border-t border-slate-50">
        {/* Language Toggle */}
        <button 
          onClick={() => setLang(lang === 'EN' ? 'Tamil' : 'EN')}
          className="w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary-200 transition-all group"
        >
          <div className="flex items-center gap-3">
            <Languages className="w-5 h-5 text-slate-400 group-hover:text-primary-500" />
            <span className="text-sm font-bold text-slate-600 italic">Language</span>
          </div>
          <span className="text-xs font-black text-primary-600 bg-white px-2 py-1 rounded-lg border border-primary-100">
            {lang}
          </span>
        </button>

        {/* User Profile Mini Card */}
        <div className="p-4 bg-slate-900 rounded-3xl text-white relative overflow-hidden group">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary-500 flex items-center justify-center font-bold text-lg select-none">
                {user?.name?.charAt(0) || 'F'}
              </div>
              <div className="overflow-hidden">
                <p className="font-bold truncate">{user?.name || 'Farmer'}</p>
                <p className="text-[10px] text-white/50 uppercase font-black tracking-tighter">Gold Member</p>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 py-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all text-sm font-bold border border-white/5"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-primary-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
