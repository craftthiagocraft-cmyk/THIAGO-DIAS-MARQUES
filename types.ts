
export enum OrderStatus {
  COMPLETED = 'Concluído',
  PREPARING = 'Em Preparo',
  CANCELLED = 'Cancelado',
  PAID = 'Pago'
}

export enum StaffStatus {
  ACTIVE = 'Ativo',
  OFF = 'Em Folga'
}

export enum StockStatus {
  OK = 'OK',
  LOW = 'Baixo Estoque',
  CRITICAL = 'Crítico'
}

export interface Order {
  id: string;
  item: string;
  quantity: number;
  unitPrice: number;
  timestamp: string;
  status: OrderStatus;
  category: string;
  table?: string;
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  shift: string;
  contact: string;
  status: StaffStatus;
  hiredDate: string;
  avatar: string;
}

export interface StockItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  supplier: string;
  status: StockStatus;
}

export interface Supplier {
  id: string;
  name: string;
  category: string;
  initials: string;
}
