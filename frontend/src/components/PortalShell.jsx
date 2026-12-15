import React from 'react';
import { LogOut, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GlassCard } from './GlassCard';

export function PortalShell({ title, roleLabel, tabs, activeTab, onTabChange, onOpenAi, children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Portal Top Bar */}
      <GlassCard className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4" hover={false}>
        <div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-blue-100 text-[#0F3D91] ring-1 ring-blue-200">
            {roleLabel}
          </span>
          <h1 className="font-display font-bold text-2xl text-[#0A224E] mt-1">{title}</h1>
          {user && (
            <p className="text-xs text-slate-600 mt-0.5">
              Signed in as <strong className="text-[#0A224E]">{user.fullName}</strong> ({user.email})
              {user.department ? ` • Dept: ${user.department}` : ''}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          {onOpenAi && (
            <button
              type="button"
              onClick={onOpenAi}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100"
            >
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>AI Assistant</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-rose-50 text-rose-800 border border-rose-200 hover:bg-rose-100"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </GlassCard>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-3">
          <GlassCard className="p-3 flex lg:flex-col gap-1.5 overflow-x-auto" hover={false}>
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`shrink-0 lg:w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all text-left ${
                    isActive
                      ? 'bg-gradient-to-r from-[#0A224E] to-[#0F3D91] text-white shadow-md'
                      : 'text-slate-700 hover:text-[#0A224E] hover:bg-blue-50'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </GlassCard>
        </aside>

        <section className="lg:col-span-9 space-y-6">{children}</section>
      </div>
    </div>
  );
}
