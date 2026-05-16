import { 
  Home, 
  ShoppingCart, 
  Package, 
  Users, 
  DollarSign, 
  BarChart3, 
  Settings, 
  Tag,
  CreditCard,
  Smartphone,
  Banknote,
  Wallet,
  ClipboardList
} from 'lucide-react';

export const MENU_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'pos', label: 'PDV / Venda', icon: ShoppingCart },
  { id: 'stock', label: 'Estoque', icon: Package },
  { id: 'products', label: 'Categorias/Itens', icon: Tag },
  { id: 'clients', label: 'Clientes', icon: Users },
  { id: 'financial', label: 'Financeiro', icon: DollarSign },
  { id: 'reports', label: 'Relatórios', icon: ClipboardList },
  { id: 'settings', label: 'Ajustes', icon: Settings },
];

export const PAYMENT_METHODS = [
  { id: 'credit', label: 'Cartão de Crédito', icon: CreditCard },
  { id: 'debit', label: 'Cartão de Débito', icon: CreditCard },
  { id: 'pix', label: 'PIX', icon: Smartphone },
  { id: 'cash', label: 'Dinheiro', icon: Banknote },
  { id: 'transfer', label: 'Transferência', icon: Banknote },
  { id: 'digital', label: 'Carteira Digital', icon: Wallet },
];
