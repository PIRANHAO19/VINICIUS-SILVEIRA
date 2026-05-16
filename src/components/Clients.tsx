import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  Search, 
  Plus, 
  Mail, 
  Phone, 
  Calendar, 
  DollarSign,
  MoreVertical,
  Filter
} from 'lucide-react';
import { INITIAL_CLIENTS, Client } from '../types';

export default function Clients() {
  const [clients] = useState<Client[]>(INITIAL_CLIENTS);

  return (
    <div className="space-y-10 font-sans">
      {/* Header Stat Cards */}
      <div className="grid grid-cols-3 gap-6">
        {[
          { label: 'Active Households', value: '1,240', icon: Users, color: 'text-neon-blue' },
          { label: 'Average Ticket', value: 'R$ 450,00', icon: DollarSign, color: 'text-neon-green' },
          { label: 'Retention Flow', value: '78%', icon: Calendar, color: 'text-neon-blue' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-slate-900/40 border border-white/5 p-6 rounded-xl relative group">
            <stat.icon className={`absolute top-6 right-6 w-8 h-8 opacity-5 ${stat.color}`} />
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-1 font-bold">{stat.label}</p>
            <p className={`text-2xl font-display font-medium tracking-tight text-white`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Control Bar */}
      <div className="flex items-center justify-between">
        <div className="flex gap-3 items-center">
          <div className="relative w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-600" />
            <input 
              type="text" 
              placeholder="Query CRM records..."
              className="w-full bg-slate-900/50 border border-white/5 rounded-lg py-2.5 pl-11 pr-4 text-xs outline-none focus:border-neon-blue/20 transition-all font-medium"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-900/50 border border-white/5 rounded-lg text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-slate-300 transition-all">
            <Filter className="w-3.5 h-3.5" />
            Segment
          </button>
        </div>

        <button className="flex items-center gap-2 px-6 py-2.5 bg-white text-black rounded-lg text-[10px] font-bold uppercase tracking-[0.2em] transition-all active:scale-95 shadow-lg">
          <Plus className="w-3.5 h-3.5" />
          Onboard Client
        </button>
      </div>

      {/* Clients List */}
      <div className="grid grid-cols-1 gap-4">
        {clients.map((client) => (
          <motion.div 
            key={client.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-slate-900/40 p-6 rounded-xl border border-white/5 flex items-center justify-between hover:bg-white/[0.01] transition-all group"
          >
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-center font-display font-medium text-neon-blue text-lg group-hover:border-neon-blue/30 transition-colors">
                {client.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-bold text-sm text-white uppercase tracking-tight mb-1.5">{client.name}</h3>
                <div className="flex items-center gap-4 text-slate-500 text-[9px] font-bold uppercase tracking-widest">
                  <span className="flex items-center gap-1.5"><Mail className="w-3 h-3 text-slate-600" /> {client.email}</span>
                  <span className="flex items-center gap-1.5"><Phone className="w-3 h-3 text-slate-600" /> {client.phone}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-12 text-right">
              <div>
                <p className="text-[9px] text-slate-600 uppercase font-bold tracking-widest mb-1.5">Last Interaction</p>
                <div className="flex items-center justify-end gap-2 text-slate-400">
                  <Calendar className="w-3 h-3 text-neon-blue/50" />
                  <span className="font-mono text-[10px]">{client.lastPurchase}</span>
                </div>
              </div>
              <div className="w-32">
                <p className="text-[9px] text-slate-600 uppercase font-bold tracking-widest mb-1.5">LTV Volume</p>
                <p className="text-lg font-display font-medium text-white tracking-tight">R$ {client.totalSpent.toFixed(2)}</p>
              </div>
              <button className="p-2 rounded hover:bg-white hover:text-black text-slate-700 transition-all">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
