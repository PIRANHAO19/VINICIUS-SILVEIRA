import React from 'react';
import { motion } from 'motion/react';
import { 
  BarChart3, 
  TrendingUp, 
  Calendar, 
  Download, 
  PieChart as PieChartIcon,
  ArrowUpRight,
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
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

const dataPerformance = [
  { month: 'Jan', vendas: 45000, meta: 40000 },
  { month: 'Fev', vendas: 52000, meta: 40000 },
  { month: 'Mar', vendas: 48000, meta: 45000 },
  { month: 'Abr', vendas: 61000, meta: 50000 },
  { month: 'Mai', vendas: 55000, meta: 55000 },
];

const dataCategories = [
  { name: 'Clubes Europeus', value: 45 },
  { name: 'Nacionais', value: 35 },
  { name: 'Seleções', value: 20 },
];

const COLORS = ['#00D2FF', '#39FF14', '#FFDF00'];

export default function Reports() {
  return (
    <div className="space-y-10 font-sans">
      {/* Header Stat Area */}
      <div className="flex items-center justify-between bg-slate-900/40 border border-white/5 p-8 rounded-xl">
        <div className="flex items-center gap-6">
          <div className="w-14 h-14 rounded-lg bg-slate-800 flex items-center justify-center border border-white/5 group-hover:border-neon-blue/30 transition-colors">
            <BarChart3 className="w-6 h-6 text-slate-500" />
          </div>
          <div>
            <h1 className="text-2xl font-display font-medium tracking-tight text-white mb-1">Business Intelligence</h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold">Strategic Performance Matrix</p>
          </div>
        </div>
        
        <div className="flex gap-4">
          <div className="px-5 py-2.5 bg-slate-900/50 border border-white/5 rounded-lg flex items-center gap-3">
            <Calendar className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-[10px] font-bold uppercase text-slate-300">Fiscal Window: 30D</span>
          </div>
          <button className="flex items-center gap-2 px-6 py-2.5 bg-white text-black rounded-lg text-[10px] font-bold uppercase tracking-[0.2em] transition-all hover:bg-slate-200 active:scale-95 shadow-lg">
            <Download className="w-3.5 h-3.5" />
            Export Consensus (.PDF)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Main Bar Chart */}
        <div className="col-span-12 bg-slate-900/40 border border-white/5 p-8 rounded-2xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">Velocity vs Projection</h3>
              <p className="text-[10px] text-slate-500 mt-1 uppercase font-medium">Monthly revenue delta (2026)</p>
            </div>
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-neon-blue" />
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Revenue</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-white/5 border border-white/20" />
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Target</span>
              </div>
            </div>
          </div>
          
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataPerformance}>
                <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="rgba(255,255,255,0.03)" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 9, fill: 'rgba(255,255,255,0.2)', fontWeight: 700 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 9, fill: 'rgba(255,255,255,0.1)', fontWeight: 400 }}
                />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.01)' }}
                  contentStyle={{ backgroundColor: '#09090b', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px', color: '#fff', fontSize: '10px' }}
                />
                <Bar dataKey="vendas" fill="#00D2FF" radius={[4, 4, 0, 0]} barSize={44} />
                <Bar dataKey="meta" fill="rgba(255,255,255,0.04)" radius={[4, 4, 0, 0]} barSize={44} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Categories Pie Chart */}
        <div className="col-span-12 lg:col-span-5 bg-slate-900/40 border border-white/5 p-8 rounded-2xl">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">Inventory Distribution</h3>
            <PieChartIcon className="w-4 h-4 text-neon-green/40" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dataCategories}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={10}
                  dataKey="value"
                >
                  {dataCategories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#09090b', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px' }}
                />
                <Legend 
                  verticalAlign="bottom" 
                  align="center"
                  wrapperStyle={{ paddingTop: '20px' }}
                  formatter={(value) => <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Products Grid */}
        <div className="col-span-12 lg:col-span-7 bg-slate-900/40 border border-white/5 p-8 rounded-2xl">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">Top Velocity SKUs</h3>
            <Trophy className="w-4 h-4 text-neon-blue/40" />
          </div>
          
          <div className="space-y-3">
            {[
              { name: 'Camisa Flamengo 2026 Home', sales: '842 Units', share: '12%', accent: 'bg-red-500/10 text-red-500' },
              { name: 'Camisa Real Madrid Home', sales: '615 Units', share: '9%', accent: 'bg-blue-500/10 text-blue-500' },
              { name: 'Camisa Brasil Retro 1970', sales: '522 Units', share: '7.5%', accent: 'bg-neon-green/10 text-neon-green' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-slate-800/10 border border-white/5 rounded-xl hover:bg-slate-800/30 transition-all group">
                <div>
                  <p className="text-[11px] font-bold text-white uppercase tracking-tight mb-1">{item.name}</p>
                  <p className="text-[9px] text-slate-600 font-bold uppercase tracking-widest">{item.sales} • {item.share} Market Share</p>
                </div>
                <div className={`px-2 py-1 rounded text-[8px] font-bold uppercase tracking-widest ${item.accent}`}>
                  High Flow
                </div>
              </div>
            ))}
          </div>

          <button className="w-full mt-10 py-3 rounded-lg border border-white/5 hover:border-white/10 text-[9px] font-bold uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-2 text-slate-600 hover:text-slate-300">
            View Performance Audit
            <History className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
