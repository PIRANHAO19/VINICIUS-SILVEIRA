import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, CheckCircle2, ChevronRight, UserPlus, HelpCircle, Trophy } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

export default function LoginPage({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const features = [
    'Controle de estoque automático',
    'PDV rápido e moderno',
    'Cadastro de clientes',
    'Histórico de vendas',
    'Relatórios completos',
    'Multiusuários',
    'Segurança avançada'
  ];

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-slate-950 overflow-hidden relative font-sans">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/20 blur-[100px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-green/10 blur-[100px] rounded-full" />
      </div>

      {/* Left Side: Branding & Info */}
      <div className="hidden lg:flex flex-col justify-center p-20 z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2.5 bg-slate-900 border border-white/5 rounded-lg">
              <Trophy className="w-6 h-6 text-neon-blue" />
            </div>
            <span className="text-xl font-display font-medium tracking-tight text-white">ELITE SPORTS</span>
          </div>

          <h1 className="text-5xl font-display font-medium leading-[1.1] mb-8 text-white tracking-tight">
            Integrated Global <br />
            <span className="text-slate-500">Logistics Solution</span>
          </h1>
          
          <p className="text-base text-slate-500 mb-12 max-w-md leading-relaxed font-medium">
            Propel your sportswear enterprise with our high-fidelity inventory and commerce engine. Engineered for institutional scale.
          </p>

          <div className="grid grid-cols-2 gap-x-8 gap-y-4">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 + idx * 0.05 }}
                className="flex items-center gap-3 text-slate-500"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-neon-green/40" />
                <span className="text-[10px] font-bold uppercase tracking-widest">{feature}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right Side: Login Form */}
      <div className="flex items-center justify-center p-8 z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="w-full max-w-sm bg-slate-900/50 border border-white/5 p-10 rounded-2xl relative overflow-hidden"
        >
          <div className="mb-12">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-white mb-2">Authenticated Entry</h2>
            <p className="text-[10px] text-slate-600 uppercase font-bold tracking-widest">Provide security tokens below</p>
          </div>

          <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
            <div className="space-y-3">
              <label className="text-[9px] font-bold uppercase tracking-widest text-slate-500 ml-1">Identity Token (Email)</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-700" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="w-full bg-slate-950 border border-white/5 rounded-lg py-3.5 pl-12 pr-4 outline-none focus:border-neon-blue/20 transition-all text-xs font-medium placeholder:text-slate-800"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[9px] font-bold uppercase tracking-widest text-slate-500 ml-1">Passphrase</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-700" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-950 border border-white/5 rounded-lg py-3.5 pl-12 pr-4 outline-none focus:border-neon-blue/20 transition-all text-xs font-medium placeholder:text-slate-800"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-[9px] text-slate-600 px-1 font-bold uppercase tracking-widest">
              <label className="flex items-center gap-2 cursor-pointer hover:text-slate-400 transition-colors">
                <input type="checkbox" className="w-3.5 h-3.5 rounded border-white/5 bg-slate-950 accent-neon-blue" />
                Persist Session
              </label>
              <button type="button" className="hover:text-white transition-colors">Credential Recovery</button>
            </div>

            <button
              type="submit"
              className="w-full bg-white text-black font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-all active:scale-95 group text-[10px] uppercase tracking-[0.3em] hover:bg-slate-100 shadow-xl"
            >
              Initialize Access
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </form>

          <div className="mt-12 pt-10 border-t border-white/5 flex flex-col gap-3">
            <button className="w-full py-3 rounded-lg border border-white/5 hover:border-white/10 flex items-center justify-center gap-2 text-[9px] font-bold uppercase tracking-widest text-slate-600 hover:text-slate-300 transition-all">
              <UserPlus className="w-3.5 h-3.5" />
              Request Ecosystem Enrollment
            </button>
            <button className="w-full py-3 rounded-lg border border-white/5 hover:border-white/10 flex items-center justify-center gap-2 text-[9px] font-bold uppercase tracking-widest text-slate-600 hover:text-slate-300 transition-all">
              <HelpCircle className="w-3.5 h-3.5" />
              Technical Assistance
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
