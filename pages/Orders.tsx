
import React, { useState } from 'react';
import { MOCK_ORDERS } from '../constants';
import { OrderStatus, Order } from '../types';

const Orders: React.FC = () => {
  const [orderList, setOrderList] = useState<Order[]>(MOCK_ORDERS);
  const [isModalOpen, setModalOpen] = useState(false);

  const handleAddOrder = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newOrder: Order = {
      id: `#ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      item: formData.get('item') as string,
      quantity: parseInt(formData.get('quantity') as string),
      unitPrice: Math.floor(Math.random() * 200) + 50,
      timestamp: 'Agora',
      status: OrderStatus.PREPARING,
      category: 'Geral',
      table: formData.get('table') as string,
    };
    setOrderList([newOrder, ...orderList]);
    setModalOpen(false);
  };

  const cancelOrder = (id: string) => {
    if(confirm('Deseja cancelar este pedido?')) {
      setOrderList(orderList.map(o => o.id === id ? { ...o, status: OrderStatus.CANCELLED } : o));
    }
  };

  const removeOrder = (id: string) => {
    if(confirm('Excluir registro permanentemente?')) {
      setOrderList(orderList.filter(o => o.id !== id));
    }
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500 relative">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black tracking-tight">Gestão de Pedidos</h2>
          <p className="text-slate-500 text-sm">Monitoramento de vendas e solicitações em tempo real.</p>
        </div>
        <button 
          onClick={() => setModalOpen(true)}
          className="h-10 px-6 bg-black text-white text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          Novo Pedido
        </button>
      </header>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white border-2 border-black w-full max-w-md p-8 animate-in zoom-in-95">
            <h3 className="text-2xl font-black mb-6 uppercase tracking-tighter">Entrada de Pedido</h3>
            <form onSubmit={handleAddOrder} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400">Item / Prato</label>
                <input name="item" className="w-full border-black border-2 p-3 font-bold" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">Mesa / Delivery</label>
                  <input name="table" className="w-full border-black border-2 p-3 font-bold" required />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">Qtd.</label>
                  <input name="quantity" type="number" defaultValue="1" className="w-full border-black border-2 p-3 font-bold" required />
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setModalOpen(false)} className="flex-1 h-12 border border-slate-200 font-bold uppercase text-xs">Descartar</button>
                <button type="submit" className="flex-1 h-12 bg-black text-white font-black uppercase text-xs">Confirmar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="border-2 border-black bg-white overflow-hidden shadow-xl">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b-2 border-black text-slate-500 text-[10px] font-black uppercase tracking-widest">
              <th className="px-6 py-4">Pedido</th>
              <th className="px-6 py-4">Item Principal</th>
              <th className="px-6 py-4 text-center">Status</th>
              <th className="px-6 py-4 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orderList.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <p className="text-sm font-black">{order.id}</p>
                  <p className="text-[9px] text-slate-400 font-black uppercase">{order.timestamp}</p>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm font-bold">{order.item}</p>
                  <span className="text-[10px] text-slate-400 font-medium">{order.table}</span>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`inline-block px-3 py-1 text-[10px] font-black uppercase border ${
                    order.status === OrderStatus.COMPLETED || order.status === OrderStatus.PAID ? 'bg-black text-white border-black' :
                    order.status === OrderStatus.CANCELLED ? 'text-rose-400 border-rose-200' : 'text-black border-black/10 bg-slate-100'
                  }`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right space-x-2">
                  {order.status !== OrderStatus.CANCELLED && (
                    <button onClick={() => cancelOrder(order.id)} className="text-slate-400 hover:text-amber-600" title="Cancelar">
                      <span className="material-symbols-outlined text-lg">block</span>
                    </button>
                  )}
                  <button onClick={() => removeOrder(order.id)} className="text-slate-400 hover:text-rose-600" title="Excluir">
                    <span className="material-symbols-outlined text-lg">delete</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Orders;
