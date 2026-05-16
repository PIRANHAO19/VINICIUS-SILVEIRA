import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownRight, 
  Calendar, 
  Download, 
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Ban
} from 'lucide-react';
import { Transaction } from '../types';

interface FinancialProps {
  transactions: Transaction[];
  key?: string;
}

export default function Financial({ transactions }: FinancialProps) {

  return (
    <div className="space-y-8">
      {/* Financial Overview Cards */}
      <div className="grid grid-cols-3 gap-6">
        {[
          { label: 'Available Balance', value: 'R$ 142.500,40', trend: '+R$ 12k THIS MONTH', up: true, icon: DollarSign, color: 'text-neon-blue' },
          { label: 'Settlements (Today)', value: 'R$ 4.250,90', trend: '24 TRANSACTIONS', up: null, icon: Calendar, color: 'text-neon-green' },
          { label: 'Payables (7 Days)', value: 'R$ 1.850,00', trend: '3 TICKETS DUE', up: false, icon: ArrowDownRight, color: 'text-red-500' },
        ].map((card, idx) => (
          <div key={idx} className="bg-slate-900/40 border border-white/5 p-8 rounded-xl relative overflow-hidden group">
            <div className={`absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity ${card.color}`}>
              <card.icon className="w-12 h-12" />
            </div>
            <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-slate-500 mb-3">{card.label}</p>
            <p className="text-3xl font-display font-medium text-white mb-4 tracking-tight">{card.value}</p>
            <div className={`flex items-center gap-2 text-[9px] font-bold px-2 py-0.5 rounded w-fit ${card.up === true ? 'bg-neon-green/5 text-neon-green' : card.up === false ? 'bg-red-500/5 text-red-500' : 'bg-white/5 text-slate-500'}`}>
              {card.up === true && <ArrowUpRight className="w-3 h-3" />}
              {card.up === false && <ArrowDownRight className="w-3 h-3" />}
              {card.trend.toUpperCase()}
            </div>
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
              placeholder="Query transaction ledger..."
              className="w-full bg-slate-900/50 border border-white/5 rounded-lg py-2.5 pl-11 pr-4 text-xs outline-none focus:border-neon-blue/20 transition-all font-medium"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-900/50 border border-white/5 rounded-lg text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-slate-300 transition-all">
            <Filter className="w-3.5 h-3.5" />
            Segment
          </button>
        </div>

        <button className="flex items-center gap-2 px-6 py-2.5 bg-slate-900/50 border border-white/5 hover:bg-slate-800 rounded-lg text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-slate-300 transition-all">
          <Download className="w-3.5 h-3.5" />
          General Export (.PDF/.CSV)
        </button>
      </div>

      {/* Transaction History */}
      <div className="bg-slate-900/40 border border-white/5 rounded-xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/[0.02] text-[9px] uppercase font-bold tracking-[0.2em] text-slate-500 border-b border-white/5">
              <th className="px-8 py-4">State</th>
              <th className="px-8 py-4">Identification</th>
              <th className="px-8 py-4">Timestamp</th>
              <th className="px-8 py-4">Class</th>
              <th className="px-8 py-4 text-right">Magnitude</th>
              <th className="px-8 py-4 text-center">Protocol</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {transactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-white/[0.01] transition-colors group">
                <td className="px-8 py-5">
                  {tx.status === 'Concluído' ? (
                    <div className="flex items-center gap-2 text-neon-green text-[9px] font-bold tracking-tighter">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      SETTLED
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-orange-400 text-[9px] font-bold tracking-tighter">
                      <Clock className="w-3.5 h-3.5" />
                      QUEUED
                    </div>
                  )}
                </td>
                <td className="px-8 py-5">
                  <p className="font-bold text-[11px] text-white/90 uppercase tracking-tight">{tx.description}</p>
                </td>
                <td className="px-8 py-5">
                  <p className="text-[10px] font-mono text-slate-600">{tx.date}</p>
                </td>
                <td className="px-8 py-5">
                  <span className={`text-[8px] font-bold uppercase px-1.5 py-0.5 rounded ${tx.type === 'Receita' ? 'bg-neon-blue/10 text-neon-blue' : 'bg-red-400/10 text-red-400'}`}>
                    {tx.type}
                  </span>
                </td>
                <td className="px-8 py-5 text-right font-display font-medium text-[11px] text-white">
                  {tx.type === 'Receita' ? '+ ' : '- '} R$ {tx.amount.toFixed(2)}
                </td>
                <td className="px-8 py-5">
                  <div className="flex justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="px-3 py-1.5 rounded border border-white/5 text-[9px] font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-all">Audit</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
