import React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  ShoppingCart, 
  CreditCard,
  Users,
  Trophy,
  History
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const dataWeekly = [
  { name: 'Seg', v: 4000, l: 2400 },
  { name: 'Ter', v: 3000, l: 1398 },
  { name: 'Qua', v: 2000, l: 3800 },
  { name: 'Qui', v: 2780, l: 3908 },
  { name: 'Sex', v: 1890, l: 4800 },
  { name: 'Sáb', v: 2390, l: 3800 },
  { name: 'Dom', v: 3490, l: 4300 },
];

export default function Home() {
  return (
    <div className="space-y-10 font-sans">
      {/* Primary KPI Cards */}
      <div className="grid grid-cols-4 gap-6">
        {[
          { label: 'Revenue (Daily)', value: 'R$ 12.450', trend: '+12.4%', up: true, icon: ShoppingCart },
          { label: 'Net Profit', value: 'R$ 4.280', trend: '+8.1%', up: true, icon: TrendingUp },
          { label: 'Units Sold', value: '84', trend: '-2.4%', up: false, icon: CreditCard },
          { label: 'Acquisition', value: '12', trend: '+14.2%', up: true, icon: Users },
        ].map((card, idx) => (
          <div key={idx} className="bg-slate-900/40 border border-white/5 p-6 rounded-xl relative overflow-hidden group">
            <div className="flex justify-between items-start mb-6">
              <div className="p-2.5 bg-slate-800 rounded-lg group-hover:bg-slate-700 transition-colors">
                <card.icon className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
              </div>
              <div className={`flex items-center gap-1 text-[9px] font-bold px-2 py-0.5 rounded ${card.up ? 'bg-neon-green/5 text-neon-green tracking-tighter' : 'bg-red-500/5 text-red-500 tracking-tighter'}`}>
                {card.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {card.trend}
              </div>
            </div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1">{card.label}</p>
            <p className="text-2xl font-display font-medium text-white tracking-tight">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Main Chart */}
        <div className="col-span-8 bg-slate-900/40 border border-white/5 p-8 rounded-2xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">Sales Velocity</h3>
              <p className="text-[10px] text-slate-500 mt-1 uppercase font-medium">Real-time performance metrics</p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-neon-blue" />
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Revenue</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-neon-green" />
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Profit</span>
              </div>
            </div>
          </div>
          
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dataWeekly}>
                <defs>
                  <linearGradient id="colorV" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00D2FF" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#00D2FF" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorL" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#39FF14" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#39FF14" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="rgba(255,255,255,0.03)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 9, fill: 'rgba(255,255,255,0.2)', fontWeight: 700 }}
                  dy={10}
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#09090b', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px', color: '#fff', fontSize: '10px' }}
                  labelStyle={{ fontWeight: 'bold', color: 'rgba(255,255,255,0.4)', marginBottom: '4px' }}
                />
                <Area type="monotone" dataKey="v" stroke="#00D2FF" strokeWidth={2} fillOpacity={1} fill="url(#colorV)" />
                <Area type="monotone" dataKey="l" stroke="#39FF14" strokeWidth={2} fillOpacity={1} fill="url(#colorL)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Side Ranking */}
        <div className="col-span-4 bg-slate-900/40 border border-white/5 p-8 rounded-2xl">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">Elite Sellers</h3>
            <Trophy className="w-4 h-4 text-neon-blue/40" />
          </div>
          
          <div className="space-y-4">
            {[
              { name: 'Ana Souza', sales: 'R$ 45k', pos: 1 },
              { name: 'Marcos Lima', sales: 'R$ 38k', pos: 2 },
              { name: 'Leticia G.', sales: 'R$ 32k', pos: 3 },
            ].map((seller) => (
              <div key={seller.pos} className="flex items-center justify-between p-4 bg-slate-800/20 border border-white/5 rounded-xl hover:bg-slate-800/40 transition-all group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center font-bold text-[9px] text-slate-500 border border-white/5 group-hover:border-neon-blue/30 transition-colors">
                    0{seller.pos}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white/80">{seller.name}</p>
                    <p className="text-[9px] text-slate-600 font-bold tracking-widest uppercase mt-0.5">YTD Volume</p>
                  </div>
                </div>
                <p className="text-sm font-bold text-neon-green tracking-tight">{seller.sales}</p>
              </div>
            ))}
          </div>

          <button className="w-full mt-10 py-3.5 rounded-lg border border-white/5 hover:border-white/10 text-[9px] font-bold uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-2 text-slate-500 hover:text-white">
            Access Full Record
            <History className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
