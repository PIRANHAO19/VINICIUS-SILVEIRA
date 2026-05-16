import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Package, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  X,
  Image as ImageIcon,
  DollarSign,
  Tag,
  Layers,
  ChevronRight
} from 'lucide-react';
import { Product } from '../types';

interface ProductsProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  key?: string;
}

export default function Products({ products, setProducts }: ProductsProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    team: '',
    price: 0,
    stock: 0,
    category: 'Home',
    sizes: ['P', 'M', 'G', 'GG']
  });

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.team) return;

    const product: Product = {
      id: Math.random().toString(36).substr(2, 9),
      name: newProduct.name!,
      team: newProduct.team!,
      price: Number(newProduct.price) || 0,
      stock: Number(newProduct.stock) || 0,
      category: newProduct.category!,
      sizes: newProduct.sizes || ['P', 'M', 'G', 'GG'],
    };

    setProducts(prev => [...prev, product]);
    setIsAdding(false);
    setNewProduct({
      name: '',
      team: '',
      price: 199.90,
      stock: 0,
      category: 'Home',
      sizes: ['P', 'M', 'G', 'GG']
    });
  };

  const removeProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="space-y-10 font-sans">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-medium tracking-tight text-white mb-2">Inventory Management</h1>
          <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold">Catalog control and replenishment system</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-lg text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-slate-200 transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          Create New Item
        </button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="bg-slate-900 border border-white/10 p-8 rounded-2xl relative overflow-hidden"
          >
            <div className="flex justify-between items-start mb-10">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-widest text-white">Item Specification</h2>
                <p className="text-[10px] text-slate-500 mt-1 uppercase font-bold tracking-widest">Entry form for new assets</p>
              </div>
              <button onClick={() => setIsAdding(false)} className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                <X className="w-4 h-4 text-slate-600" />
              </button>
            </div>

            <form onSubmit={handleAddProduct} className="grid grid-cols-2 gap-10">
              <div className="space-y-6">
                <div>
                  <label className="text-[9px] uppercase font-bold tracking-[0.2em] text-slate-500 block mb-2.5">Display Name</label>
                  <input 
                    type="text" 
                    value={newProduct.name}
                    onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                    placeholder="camisa oficial model..."
                    className="w-full bg-slate-900/50 border border-white/5 rounded-lg py-3 px-4 text-xs outline-none focus:border-neon-blue/20 transition-all font-medium"
                    required
                  />
                </div>
                <div>
                  <label className="text-[9px] uppercase font-bold tracking-[0.2em] text-slate-500 block mb-2.5">Club / Organization</label>
                  <input 
                    type="text" 
                    value={newProduct.team}
                    onChange={e => setNewProduct({...newProduct, team: e.target.value})}
                    placeholder="Real Madrid C.F."
                    className="w-full bg-slate-900/50 border border-white/5 rounded-lg py-3 px-4 text-xs outline-none focus:border-neon-blue/20 transition-all font-medium"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="text-[9px] uppercase font-bold tracking-[0.2em] text-slate-500 block mb-2.5">MSRP (BRL)</label>
                    <input 
                      type="number" 
                      step="0.01"
                      value={newProduct.price}
                      onChange={e => setNewProduct({...newProduct, price: parseFloat(e.target.value)})}
                      className="w-full bg-slate-900/50 border border-white/5 rounded-lg py-3 px-4 text-xs outline-none focus:border-neon-blue/20 transition-all font-mono"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-[9px] uppercase font-bold tracking-[0.2em] text-slate-500 block mb-2.5">Opening Stock</label>
                    <input 
                      type="number" 
                      value={newProduct.stock}
                      onChange={e => setNewProduct({...newProduct, stock: parseInt(e.target.value)})}
                      className="w-full bg-slate-900/50 border border-white/5 rounded-lg py-3 px-4 text-xs outline-none focus:border-neon-blue/20 transition-all font-mono"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="text-[9px] uppercase font-bold tracking-[0.2em] text-slate-500 block mb-2.5">Category Designation</label>
                  <select 
                    value={newProduct.category}
                    onChange={e => setNewProduct({...newProduct, category: e.target.value})}
                    className="w-full bg-slate-900/50 border border-white/5 rounded-lg py-3 px-4 text-xs outline-none focus:border-neon-blue/20 transition-all appearance-none font-bold uppercase tracking-widest text-slate-400"
                  >
                    <option value="Home">Home</option>
                    <option value="Away">Away</option>
                    <option value="Third">Third</option>
                    <option value="Retro">Retro</option>
                    <option value="Treino">Treino</option>
                  </select>
                </div>
                <div>
                  <label className="text-[9px] uppercase font-bold tracking-[0.2em] text-slate-500 block mb-2.5">Size Run Available</label>
                  <div className="grid grid-cols-5 gap-2">
                    {['P', 'M', 'G', 'GG', 'XG'].map(size => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => {
                          const sizes = newProduct.sizes || [];
                          if (sizes.includes(size)) {
                            setNewProduct({...newProduct, sizes: sizes.filter(s => s !== size)});
                          } else {
                            setNewProduct({...newProduct, sizes: [...sizes, size]});
                          }
                        }}
                        className={`py-3 rounded-lg border font-bold text-[10px] flex items-center justify-center transition-all ${
                          newProduct.sizes?.includes(size) 
                            ? 'bg-neon-blue text-black border-neon-blue' 
                            : 'bg-slate-800 text-slate-600 border-white/5'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="pt-6">
                  <button type="submit" className="w-full bg-white text-black font-bold py-4 rounded-lg text-[10px] uppercase tracking-[0.3em] hover:bg-slate-100 transition-all shadow-lg active:scale-95">
                    Commit to Database
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-2 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-slate-900/40 border border-white/5 p-6 rounded-xl flex items-center justify-between group hover:bg-white/[0.01] transition-all">
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 rounded bg-slate-900 flex items-center justify-center border border-white/5 group-hover:border-neon-blue/30 transition-colors">
                <Package className="w-5 h-5 text-slate-700 group-hover:text-white transition-colors" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-white/90 mb-1 leading-tight uppercase tracking-tight">{product.name}</h3>
                <div className="flex items-center gap-3">
                  <span className="text-[9px] font-bold uppercase text-neon-blue tracking-widest">{product.team}</span>
                  <span className="text-[9px] font-bold uppercase text-slate-600 tracking-widest">{product.category}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-10">
              <div className="text-right">
                <p className="text-[9px] uppercase font-bold tracking-widest text-slate-700 mb-1">MSRP</p>
                <p className="text-base font-display font-medium text-white">R$ {product.price.toFixed(2)}</p>
              </div>
              <div className="flex gap-1.5">
                <button className="p-2 rounded hover:bg-white hover:text-black text-slate-700 transition-all">
                  <Edit3 className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => removeProduct(product.id)}
                  className="p-2 rounded hover:bg-red-500/20 hover:text-red-500 text-slate-700 transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
