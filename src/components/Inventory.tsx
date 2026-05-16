import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Package, 
  Search, 
  Filter, 
  Plus, 
  Edit3, 
  Trash2, 
  AlertTriangle,
  ArrowUpRight,
  TrendingUp,
  History
} from 'lucide-react';
import { Product } from '../types';

interface InventoryProps {
  products: Product[];
  key?: string;
}

export default function Inventory({ products }: InventoryProps) {

  return (
    <div className="space-y-8">
      {/* Quick Stats Header */}
      <div className="grid grid-cols-4 gap-6">
        {[
          { label: 'SKUs Active', value: '1,248', icon: Package, color: 'text-neon-blue' },
          { label: 'Low Stock', value: '14', icon: AlertTriangle, color: 'text-red-500' },
          { label: 'New Arrivals', value: '+42', icon: ArrowUpRight, color: 'text-neon-green' },
          { label: 'Turnover Rate', value: '84%', icon: TrendingUp, color: 'text-neon-blue' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-slate-900/40 border border-white/5 p-6 rounded-xl relative group overflow-hidden">
            <div className={`absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity ${stat.color}`}>
              <stat.icon className="w-12 h-12" />
            </div>
            <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-500 mb-2">{stat.label}</p>
            <p className={`text-2xl font-display font-medium text-white`}>{stat.value}</p>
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
              placeholder="Search inventory matrix..."
              className="w-full bg-slate-900/50 border border-white/5 rounded-lg py-2.5 pl-11 pr-4 text-xs outline-none focus:border-neon-blue/20 transition-all"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-900/50 border border-white/5 rounded-lg text-[10px] font-bold text-slate-500 uppercase tracking-widest hover:text-slate-300 transition-colors">
            <Filter className="w-3.5 h-3.5" />
            Filters
          </button>
        </div>

        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-900/50 border border-white/5 hover:bg-slate-800 rounded-lg text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-slate-300 transition-all">
            <History className="w-3.5 h-3.5" />
            Movement Logs
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-white text-black rounded-lg text-[10px] font-bold tracking-widest transition-all hover:bg-slate-200 uppercase">
            <Plus className="w-3.5 h-3.5" />
            Create Listing
          </button>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-slate-900/40 border border-white/5 rounded-xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/[0.02] text-[9px] uppercase font-bold tracking-[0.2em] text-slate-500 border-b border-white/5">
              <th className="px-8 py-4">Item Matrix</th>
              <th className="px-8 py-4">Class</th>
              <th className="px-8 py-4">Sizing</th>
              <th className="px-8 py-4 text-center">Availability</th>
              <th className="px-8 py-4 text-right">Stock</th>
              <th className="px-8 py-4 text-right">Unit Price</th>
              <th className="px-8 py-4 text-center">Batch Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-white/[0.01] transition-colors group">
                <td className="px-8 py-5">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded bg-slate-900 flex items-center justify-center shrink-0 border border-white/5 group-hover:border-neon-blue/30 transition-colors">
                      <Package className="w-4 h-4 text-slate-600" />
                    </div>
                    <div>
                      <p className="font-bold text-[11px] text-white/90 leading-tight mb-1 uppercase tracking-tight">{product.name}</p>
                      <p className="text-[10px] text-neon-blue font-bold tracking-widest uppercase">{product.team}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-5">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{product.category}</span>
                </td>
                <td className="px-8 py-5">
                  <div className="flex gap-1.5 flex-wrap">
                    {product.sizes.map(size => (
                      <span key={size} className="text-[9px] font-bold border border-white/5 px-1.5 py-0.5 rounded-sm text-slate-600">
                        {size}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-8 py-5 text-center">
                  <div className="flex justify-center">
                    {product.stock <= 3 ? (
                      <span className="px-2 py-0.5 bg-red-400/10 text-red-400 text-[8px] font-bold tracking-widest rounded uppercase">
                        CRITICAL
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 bg-neon-green/10 text-neon-green text-[8px] font-bold tracking-widest rounded uppercase">
                        OPTIMAL
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-8 py-5 text-right font-mono text-[10px]">
                  <span className={product.stock <= 3 ? 'text-red-400 font-bold' : 'text-slate-400'}>
                    {product.stock} Units
                  </span>
                </td>
                <td className="px-8 py-5 text-right font-display font-medium text-white text-[11px]">
                  R$ {product.price.toFixed(2)}
                </td>
                <td className="px-8 py-5">
                  <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 rounded hover:bg-white hover:text-black text-slate-600 transition-all">
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button className="p-2 rounded hover:bg-red-500/20 hover:text-red-500 text-slate-600 transition-all">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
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
