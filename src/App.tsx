import React, { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import LoginPage from './components/LoginPage';
import AppLayout from './components/AppLayout';
import Home from './components/Home';
import POS from './components/POS';
import Inventory from './components/Inventory';
import Clients from './components/Clients';
import Financial from './components/Financial';
import Reports from './components/Reports';
import Products from './components/Products';
import { INITIAL_PRODUCTS, INITIAL_TRANSACTIONS, Product, Transaction } from './types';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveTab('dashboard');
  };

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <AppLayout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
      onLogout={handleLogout}
    >
      <AnimatePresence mode="wait">
        {activeTab === 'dashboard' && <Home key="home" />}
        {activeTab === 'pos' && (
          <POS 
            key="pos" 
            products={products} 
            setProducts={setProducts} 
            setTransactions={setTransactions} 
          />
        )}
        {activeTab === 'stock' && <Inventory key="stock" products={products} />}
        {activeTab === 'products' && (
          <Products 
            key="products" 
            products={products} 
            setProducts={setProducts} 
          />
        )}
        {activeTab === 'clients' && <Clients key="clients" />}
        {activeTab === 'financial' && <Financial key="financial" transactions={transactions} />}
        {activeTab === 'reports' && <Reports key="reports" />}
        
        {/* Fallback for unhandled tabs */}
        {!['dashboard', 'pos', 'stock', 'clients', 'financial', 'reports', 'products'].includes(activeTab) && (
          <div key="placeholder" className="h-full flex flex-col items-center justify-center text-white/20">
            <div className="w-20 h-20 rounded-[2rem] border-4 border-dashed border-white/5 mb-6" />
            <h2 className="text-2xl font-display font-bold mb-2">Módulo em Desenvolvimento</h2>
            <p className="text-sm">Esta funcionalidade estará disponível em breve na Elite Sports Store.</p>
          </div>
        )}
      </AnimatePresence>
    </AppLayout>
  );
}

