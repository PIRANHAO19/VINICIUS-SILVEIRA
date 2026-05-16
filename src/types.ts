export interface Product {
  id: string;
  name: string;
  team: string;
  price: number;
  stock: number;
  category: string;
  sizes: string[];
  image?: string;
  featured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Camisa Flamengo 2026',
    team: 'Flamengo',
    price: 199.90,
    stock: 12,
    category: 'Home',
    sizes: ['P', 'M', 'G', 'GG'],
    featured: true
  },
  {
    id: '2',
    name: 'Camisa Real Madrid 2026',
    team: 'Real Madrid',
    price: 249.90,
    stock: 8,
    category: 'Away',
    sizes: ['M', 'G', 'GG'],
    featured: true
  },
  {
    id: '3',
    name: 'Camisa Seleção Brasileira 2026',
    team: 'Brasil',
    price: 179.90,
    stock: 15,
    category: 'Home',
    sizes: ['P', 'M', 'G'],
    featured: true
  },
  {
    id: '4',
    name: 'Camisa Barcelona 2026',
    team: 'Barcelona',
    price: 229.90,
    stock: 5,
    category: 'Home',
    sizes: ['P', 'G'],
  },
  {
    id: '5',
    name: 'Camisa Manchester City',
    team: 'Man City',
    price: 239.90,
    stock: 3,
    category: 'Third',
    sizes: ['M', 'G'],
  },
  {
    id: '6',
    name: 'Camisa PSG Home',
    team: 'PSG',
    price: 219.90,
    stock: 10,
    category: 'Home',
    sizes: ['P', 'M', 'G', 'GG'],
  }
];

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalSpent: number;
  lastPurchase: string;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: 'Pendente' | 'Concluído' | 'Cancelado';
  type: 'Receita' | 'Despesa';
}

export const INITIAL_CLIENTS: Client[] = [
  { id: '1', name: 'Alvaro Pacheco', email: 'alvaro@clube.com', phone: '(11) 98888-7777', totalSpent: 1250.40, lastPurchase: '2026-05-10' },
  { id: '2', name: 'Marta Silva', email: 'marta.silva@gmail.com', phone: '(21) 97777-6666', totalSpent: 450.00, lastPurchase: '2026-05-12' },
  { id: '3', name: 'Rodrigo Faro', email: 'faro@record.com', phone: '(11) 95555-4444', totalSpent: 3200.90, lastPurchase: '2026-05-15' },
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: '1', date: '2026-05-15', description: 'Venda Camisa Flamengo', amount: 199.90, status: 'Concluído', type: 'Receita' },
  { id: '2', date: '2026-05-15', description: 'Pagamento Fornecedor Nike', amount: 1200.00, status: 'Concluído', type: 'Despesa' },
  { id: '3', date: '2026-05-14', description: 'Venda Camisa Real Madrid', amount: 249.90, status: 'Concluído', type: 'Receita' },
  { id: '4', date: '2026-05-14', description: 'Manutenção Ar Condicionado', amount: 350.00, status: 'Pendente', type: 'Despesa' },
];
