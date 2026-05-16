import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  ShoppingCart, 
  Trash2, 
  ChevronRight, 
  Heart, 
  TrendingUp,
  Tag,
  CheckCircle2
} from 'lucide-react';
import { Product, CartItem, Transaction } from '../types';
import { PAYMENT_METHODS } from '../constants';

interface POSProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  setTransactions: React.Dispatch<React.SetStateAction<Transaction[]>>;
  key?: string;
}

export default function POS({ products, setProducts, setTransactions }: POSProps) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activePayment, setActivePayment] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const addToCart = (product: Product) => {
    if (product.stock <= 0) return;
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) return prev;
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleFinalizeSale = () => {
    if (cart.length === 0 || !activePayment) return;

    // Update Stocks
    setProducts(prev => prev.map(p => {
      const cartItem = cart.find(ci => ci.id === p.id);
      if (cartItem) {
        return { ...p, stock: Math.max(0, p.stock - cartItem.quantity) };
      }
      return p;
    }));

    // Add Transaction
    const newTransaction: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString().split('T')[0],
      description: `Venda ${cart.length} item(s)`,
      amount: total,
      status: 'Concluído',
      type: 'Receita'
    };
    setTransactions(prev => [newTransaction, ...prev]);

    // Clear and show success
    setCart([]);
    setActivePayment(null);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const getTeamAccent = (team: string) => {
    const t = team.toLowerCase();
    if (t.includes('flamengo')) return 'product-accent-flamengo';
    if (t.includes('real madrid') || t.includes('madrid')) return 'product-accent-madrid';
    if (t.includes('brasil')) return 'product-accent-brasil';
    return 'product-accent-default';
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discount = subtotal > 500 ? subtotal * 0.1 : 0;
  const shipping = subtotal > 0 ? 15 : 0;
  const total = subtotal - discount + shipping;

  return (
    <div className="grid grid-cols-12 gap-10 h-full relative font-sans">
      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-neon-green text-black px-6 py-3 rounded-lg flex items-center gap-3 font-bold text-sm shadow-xl"
          >
            <CheckCircle2 className="w-4 h-4" />
            OPERÇÃO CONCLUÍDA
          </motion.div>
        )}
      </AnimatePresence>
      {/* Product Selection */}
      <div className="col-span-8 flex flex-col gap-10">
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 flex items-center">
              CATÁLOGO DE DISPONÍVEIS
            </h2>
            <div className="flex gap-2">
              <button className="px-5 py-1.5 rounded-md bg-white/10 text-[10px] font-bold text-white tracking-widest">GERAL</button>
              <button className="px-5 py-1.5 rounded-md border border-white/5 text-[10px] font-bold text-slate-500 tracking-widest hover:text-slate-300 transition-colors uppercase">Clubes</button>
              <button className="px-5 py-1.5 rounded-md border border-white/5 text-[10px] font-bold text-slate-500 tracking-widest hover:text-slate-300 transition-colors uppercase">Seleções</button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {products.map((product) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                whileHover={{ y: -4 }}
                className={`bg-slate-900/40 border border-white/5 rounded-xl transition-all group overflow-hidden ${getTeamAccent(product.team)}`}
              >
                <div className="h-44 bg-slate-800/20 flex items-center justify-center relative">
                  <div className="w-16 h-16 rounded-full bg-slate-900/50 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                    {product.team.toLowerCase().includes('brasil') ? '🌟' : 
                     product.team.toLowerCase().includes('flamengo') ? '⚽' : 
                     product.team.toLowerCase().includes('madrid') ? '⚔️' : '👕'}
                  </div>
                  {product.featured && (
                    <div className="absolute top-4 right-4 text-[9px] font-bold text-neon-blue tracking-widest uppercase">
                      Featured
                    </div>
                  )}
                  {product.stock <= 3 && (
                    <div className="absolute bottom-4 left-4 text-[8px] font-bold text-red-400 tracking-widest uppercase bg-red-400/10 px-2 py-0.5 rounded">
                      Low Stock
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-semibold text-white/90 text-sm uppercase tracking-tight truncate flex-1">{product.name}</h3>
                    <p className="font-mono text-sm text-neon-blue font-bold ml-4">R${product.price.toFixed(2)}</p>
                  </div>
                  <p className="text-[10px] text-slate-600 font-medium tracking-wide mb-6 uppercase">{product.category} • {product.sizes.join('/')}</p>
                  
                  <button 
                    onClick={() => addToCart(product)}
                    disabled={product.stock <= 0}
                    className="w-full py-3 rounded-lg bg-slate-800 hover:bg-white hover:text-black text-slate-400 text-[10px] font-bold tracking-[0.2em] transition-all active:scale-95 disabled:opacity-30 uppercase"
                  >
                    Adicionar Items
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      {/* Checkout Sidebar */}
      <div className="col-span-4 flex flex-col h-full overflow-hidden">
        <div className="bg-sidebar-bg border border-white/5 rounded-2xl flex flex-col h-full relative overflow-hidden">
          {/* Header */}
          <div className="p-6 border-b border-white/5 flex justify-between items-center shrink-0">
            <h3 className="font-bold text-xs uppercase tracking-widest text-slate-500">Checkout</h3>
            <span className="text-[9px] font-bold text-white/40 uppercase tracking-tighter">Queue: {cart.length} Unit(s)</span>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-5 custom-scrollbar">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center justify-between group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded bg-slate-900 flex items-center justify-center shrink-0 text-lg border border-white/5">
                      👕
                    </div>
                    <div>
                      <h4 className="text-[11px] font-semibold text-slate-300 leading-tight uppercase tracking-tight">{item.name}</h4>
                      <p className="text-[9px] text-slate-600 uppercase font-bold mt-0.5 tracking-tighter">{item.category} • SZ {item.sizes[0]}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] font-bold font-mono text-white">R${item.price.toFixed(2)}</p>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-[9px] text-red-500/30 hover:text-red-500 font-bold uppercase tracking-widest transition-colors mt-0.5"
                    >
                      Remove
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {cart.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-slate-700 py-12">
                <span className="text-xs font-bold uppercase tracking-[0.2em] opacity-30">No active ticket</span>
              </div>
            )}
          </div>

          {/* Payment & Total */}
          <div className="p-6 bg-white/[0.01] border-t border-white/5 shrink-0">
            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-[11px] font-medium text-slate-500 uppercase tracking-widest">
                <span>Gross Amount</span>
                <span className="font-mono text-slate-400">R$ {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[11px] font-bold text-red-400/80 uppercase tracking-widest">
                <span>Adjustments</span>
                <span className="font-mono">- R$ {discount.toFixed(2)}</span>
              </div>
              <div className="pt-4 flex justify-between items-end">
                <span className="text-xs uppercase font-black tracking-[0.2em] text-white/50">Total Payable</span>
                <span className="text-3xl font-display font-bold text-white tracking-tighter">R${total.toFixed(2).replace('.', ',')}</span>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="grid grid-cols-2 gap-2 mb-6">
              {PAYMENT_METHODS.slice(0, 4).map((method) => {
                const isActive = activePayment === method.id;
                return (
                  <button
                    key={method.id}
                    onClick={() => setActivePayment(method.id)}
                    className={`h-11 border rounded-lg flex items-center justify-center text-[10px] font-bold transition-all uppercase tracking-widest ${
                      isActive 
                        ? 'border-white bg-white text-black' 
                        : 'border-white/5 text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    {method.id}
                  </button>
                );
              })}
            </div>

            <button
              onClick={handleFinalizeSale}
              disabled={cart.length === 0 || !activePayment}
              className="w-full bg-neon-blue text-black font-black py-4 rounded-lg text-xs uppercase tracking-[0.3em] mb-4 hover:opacity-90 disabled:opacity-10 disabled:cursor-not-allowed transition-all active:scale-95"
            >
              Commit Transaction
            </button>
            <div className="grid grid-cols-2 gap-3">
              <button className="py-2.5 rounded-lg border border-white/5 text-[9px] font-bold uppercase tracking-widest text-slate-600 hover:text-slate-300 transition-all">Print Receipt</button>
              <button onClick={() => setCart([])} className="py-2.5 rounded-lg border border-white/5 text-[9px] font-bold uppercase tracking-widest text-red-500/50 hover:text-red-500 transition-all">Void Bill</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
