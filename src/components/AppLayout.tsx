import React from 'react';
import { motion } from 'motion/react';
import { LogOut, Bell, Search, User } from 'lucide-react';
import { MENU_ITEMS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

export default function AppLayout({ children, activeTab, setActiveTab, onLogout }: LayoutProps) {
  return (
    <div className="flex h-screen bg-deep-bg text-slate-300 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-sidebar-bg border-r border-white/5 flex flex-col z-20">
        <div className="p-8 flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-white flex items-center justify-center">
            <span className="text-xs font-black text-black">⚽</span>
          </div>
          <span className="font-display font-medium tracking-tight text-white">ELITE<span className="font-bold">SPORTS</span></span>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all group relative text-sm ${
                  isActive 
                    ? 'bg-white/10 text-white font-semibold' 
                    : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-neon-blue' : 'group-hover:text-slate-300'} transition-colors`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-6 border-t border-white/5">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-400/5 transition-all text-sm font-medium"
          >
            <LogOut className="w-4 h-4" />
            <span>Encerrar Sessão</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-8 z-10 shrink-0 bg-deep-bg/80 backdrop-blur-md">
          <div className="flex items-center gap-4 w-96">
            <div className="relative w-full group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-600" />
              <input 
                type="text" 
                placeholder="Busca avançada..."
                className="w-full bg-slate-900/50 border border-white/5 rounded-lg py-2 pl-10 pr-4 text-xs outline-none focus:border-neon-blue/30 transition-all font-medium"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-[9px] uppercase tracking-widest text-slate-500 font-bold mb-0.5">Terminal ID: 0824</p>
              <p className="text-[10px] text-neon-green font-bold flex items-center justify-end gap-1.5">
                <span className="w-1.5 h-1.5 bg-neon-green rounded-full shadow-[0_0_8px_rgba(57,255,20,0.4)]" />
                SISTEMA OPERANTE
              </p>
            </div>
            
            <div className="h-6 w-px bg-white/5" />

            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-xs font-semibold text-white">Vitor Silva</p>
                <p className="text-[9px] font-medium text-slate-600 tracking-wider">Root Admin</p>
              </div>
              <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center border border-white/10">
                <User className="w-5 h-5 text-slate-400" />
              </div>
            </div>
          </div>
        </header>

        {/* Content Viewport */}
        <div className="flex-1 overflow-y-auto bg-deep-bg custom-scrollbar p-8">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full"
          >
            {children}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
