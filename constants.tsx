
import { Order, StaffMember, StockItem, Supplier, OrderStatus, StaffStatus, StockStatus } from './types';

export const MOCK_ORDERS: Order[] = [
  { id: '#ORD-1024', item: 'Monitor Gamer 27" 144Hz', quantity: 2, unitPrice: 1549.9, timestamp: 'Há 2 horas', status: OrderStatus.COMPLETED, category: 'Eletrônicos' },
  { id: '#ORD-1025', item: 'Teclado Mecânico RGB', quantity: 5, unitPrice: 429.0, timestamp: 'Há 5 horas', status: OrderStatus.PREPARING, category: 'Periféricos' },
  { id: '#ORD-1026', item: 'Mouse Sem Fio Ergonomico', quantity: 12, unitPrice: 189.9, timestamp: 'Há 6 horas', status: OrderStatus.COMPLETED, category: 'Periféricos' },
  { id: '#ORD-1027', item: 'Headset Pro 7.1 Surround', quantity: 3, unitPrice: 675.5, timestamp: 'Ontem', status: OrderStatus.CANCELLED, category: 'Hardware' },
  { id: '#ORD-1028', item: 'Notebook Ultra Slim 16GB', quantity: 1, unitPrice: 5890.0, timestamp: 'Ontem', status: OrderStatus.PREPARING, category: 'Eletrônicos' },
];

export const MOCK_SALES: Order[] = [
  { id: '#ORD-9842', item: 'Combo Hambúrguer Artesanal', quantity: 1, unitPrice: 142.5, timestamp: '14:25 - 24 Out', status: OrderStatus.PAID, category: 'Pratos', table: 'Mesa 08' },
  { id: '#ORD-9841', item: 'Pizza Margherita Família', quantity: 1, unitPrice: 89.0, timestamp: '14:12 - 24 Out', status: OrderStatus.PREPARING, category: 'Pratos', table: 'Mesa 12' },
  { id: '#ORD-9840', item: 'Salmão ao Molho de Ervas', quantity: 1, unitPrice: 115.2, timestamp: '13:55 - 24 Out', status: OrderStatus.PAID, category: 'Pratos', table: 'Delivery' },
  { id: '#ORD-9839', item: 'Risoto de Camarão', quantity: 1, unitPrice: 96.0, timestamp: '13:48 - 24 Out', status: OrderStatus.CANCELLED, category: 'Pratos', table: 'Mesa 02' },
];

export const MOCK_STAFF: StaffMember[] = [
  { id: '1', name: 'Carlos Silva', role: 'Chef Executive', shift: 'Manhã', contact: '(11) 98888-1111', status: StaffStatus.ACTIVE, hiredDate: 'Mai/2022', avatar: 'https://picsum.photos/seed/carlos/100/100' },
  { id: '2', name: 'Ana Souza', role: 'Garçom Sênior', shift: 'Tarde', contact: '(11) 98888-2222', status: StaffStatus.ACTIVE, hiredDate: 'Jan/2023', avatar: 'https://picsum.photos/seed/ana/100/100' },
  { id: '3', name: 'Ricardo Lima', role: 'Gerente Geral', shift: 'Noite', contact: '(11) 98888-3333', status: StaffStatus.OFF, hiredDate: 'Dez/2021', avatar: 'https://picsum.photos/seed/ricardo/100/100' },
  { id: '4', name: 'Beatriz Santos', role: 'Recepcionista', shift: 'Manhã', contact: '(11) 98888-4444', status: StaffStatus.ACTIVE, hiredDate: 'Ago/2023', avatar: 'https://picsum.photos/seed/beatriz/100/100' },
  { id: '5', name: 'Marcos Oliveira', role: 'Sous Chef', shift: 'Noite', contact: '(11) 98888-5555', status: StaffStatus.OFF, hiredDate: 'Out/2022', avatar: 'https://picsum.photos/seed/marcos/100/100' },
];

export const MOCK_STOCK: StockItem[] = [
  { id: '1', name: 'Mignon (Corte Especial)', category: 'Proteínas', quantity: 12.5, unit: 'kg', unitPrice: 78.9, supplier: 'Frigorífico Central', status: StockStatus.OK },
  { id: '2', name: 'Azeite de Oliva Extra Virgem', category: 'Secos', quantity: 2.0, unit: 'un', unitPrice: 42.0, supplier: 'Distribuidora Gourmet', status: StockStatus.LOW },
  { id: '3', name: 'Cerveja Artesanal IPA 500ml', category: 'Bebidas', quantity: 48.0, unit: 'un', unitPrice: 18.5, supplier: 'Brejas & Cia', status: StockStatus.OK },
  { id: '4', name: 'Arroz Arbóreo', category: 'Secos', quantity: 15.0, unit: 'kg', unitPrice: 22.9, supplier: 'Distribuidora Gourmet', status: StockStatus.OK },
  { id: '5', name: 'Salmão Fresco (Filé)', category: 'Proteínas', quantity: 3.5, unit: 'kg', unitPrice: 94.0, supplier: 'Peixaria do Porto', status: StockStatus.LOW },
  { id: '6', name: 'Tomate Cereja', category: 'Vegetais', quantity: 0.5, unit: 'kg', unitPrice: 14.9, supplier: 'Hortifruti Local', status: StockStatus.CRITICAL },
];

export const MOCK_SUPPLIERS: Supplier[] = [
  { id: '1', name: 'Frigorífico Central', category: 'Proteínas', initials: 'FG' },
  { id: '2', name: 'Distribuidora Gourmet', category: 'Secos & Importados', initials: 'DG' },
  { id: '3', name: 'Peixaria do Porto', category: 'Pescados', initials: 'PP' },
];
