
import React, { useState } from 'react';
import { MOCK_STOCK, MOCK_SUPPLIERS } from '../constants';
import { StockStatus, StockItem, Supplier } from '../types';

const Stock: React.FC = () => {
  const [items, setItems] = useState<StockItem[]>(MOCK_STOCK);
  const [suppliers, setSuppliers] = useState<Supplier[]>(MOCK_SUPPLIERS);
  
  const [itemModal, setItemModal] = useState<{open: boolean, data?: StockItem | null}>({ open: false });
  const [supModal, setSupModal] = useState<{open: boolean, data?: Supplier | null}>({ open: false });

  // --- Actions for Items ---
  const handleSaveItem = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newItem: StockItem = {
      id: itemModal.data?.id || Math.random().toString(36).substr(2, 9),
      name: formData.get('name') as string,
      category: formData.get('category') as string,
      quantity: parseFloat(formData.get('quantity') as string),
      unit: formData.get('unit') as string,
      unitPrice: parseFloat(formData.get('unitPrice') as string),
      supplier: formData.get('supplier') as string,
      status: StockStatus.OK,
    };

    if (itemModal.data) {
      setItems(items.map(i => i.id === itemModal.data?.id ? newItem : i));
    } else {
      setItems([newItem, ...items]);
    }
    setItemModal({ open: false });
  };

  const removeItem = (id: string) => {
    if(confirm('Deseja realmente excluir este item?')) {
      setItems(items.filter(i => i.id !== id));
    }
  };

  // --- Actions for Suppliers ---
  const handleSaveSup = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const newSup: Supplier = {
      id: supModal.data?.id || Math.random().toString(36).substr(2, 9),
      name,
      category: formData.get('category') as string,
      initials: name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
    };

    if (supModal.data) {
      setSuppliers(suppliers.map(s => s.id === supModal.data?.id ? newSup : s));
    } else {
      setSuppliers([newSup, ...suppliers]);
    }
    setSupModal({ open: false });
  };

  const removeSup = (id: string) => {
    if(confirm('Deseja excluir este fornecedor?')) {
      setSuppliers(suppliers.filter(s => s.id !== id));
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 relative">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-black tracking-tighter">Gestão de Estoque</h1>
          <p className="text-slate-500 text-sm max-w-lg">Controle total de insumos e fornecedores parceiros.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button 
            onClick={() => setSupModal({ open: true })}
            className="h-11 px-5 border border-black flex items-center gap-2 text-[10px] font-black uppercase tracking-widest hover:bg-slate-50"
          >
            <span className="material-symbols-outlined text-sm">contact_page</span>
            Novo Fornecedor
          </button>
          <button 
            onClick={() => setItemModal({ open: true })}
            className="h-11 px-6 bg-black text-white flex items-center gap-2 text-[10px] font-black uppercase tracking-widest hover:bg-zinc-800"
          >
            <span className="material-symbols-outlined text-sm">add_box</span>
            Adicionar Insumo
          </button>
        </div>
      </header>

      {/* ITEM MODAL (Add/Edit) */}
      {itemModal.open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white border-2 border-black w-full max-w-lg p-8 animate-in zoom-in-95">
            <h3 className="text-2xl font-black mb-6 uppercase tracking-tighter">
              {itemModal.data ? 'Editar Insumo' : 'Novo Insumo'}
            </h3>
            <form onSubmit={handleSaveItem} className="grid grid-cols-2 gap-4">
              <div className="col-span-2 space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400">Nome do Item</label>
                <input name="name" defaultValue={itemModal.data?.name} className="w-full border-black border-2 p-3 font-bold" required />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400">Categoria</label>
                <select name="category" defaultValue={itemModal.data?.category} className="w-full border-black border-2 p-3 font-bold">
                  <option>Proteínas</option>
                  <option>Secos</option>
                  <option>Bebidas</option>
                  <option>Vegetais</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400">Unidade</label>
                <input name="unit" defaultValue={itemModal.data?.unit} placeholder="kg, un, L" className="w-full border-black border-2 p-3 font-bold" required />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400">Quantidade</label>
                <input name="quantity" type="number" step="0.01" defaultValue={itemModal.data?.quantity} className="w-full border-black border-2 p-3 font-bold" required />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400">Preço Unitário</label>
                <input name="unitPrice" type="number" step="0.01" defaultValue={itemModal.data?.unitPrice} className="w-full border-black border-2 p-3 font-bold" required />
              </div>
              <div className="col-span-2 flex gap-3 pt-4">
                <button type="button" onClick={() => setItemModal({ open: false })} className="flex-1 h-12 border border-slate-200 font-bold uppercase text-xs">Cancelar</button>
                <button type="submit" className="flex-1 h-12 bg-black text-white font-black uppercase text-xs">Confirmar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SUPPLIER MODAL (Add/Edit) */}
      {supModal.open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white border-2 border-black w-full max-w-md p-8 animate-in zoom-in-95">
            <h3 className="text-2xl font-black mb-6 uppercase tracking-tighter">
              {supModal.data ? 'Editar Fornecedor' : 'Novo Fornecedor'}
            </h3>
            <form onSubmit={handleSaveSup} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400">Nome/Empresa</label>
                <input name="name" defaultValue={supModal.data?.name} className="w-full border-black border-2 p-3 font-bold" required />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400">Categoria de Insumo</label>
                <input name="category" defaultValue={supModal.data?.category} className="w-full border-black border-2 p-3 font-bold" required />
              </div>
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setSupModal({ open: false })} className="flex-1 h-12 border border-slate-200 font-bold uppercase text-xs">Cancelar</button>
                <button type="submit" className="flex-1 h-12 bg-black text-white font-black uppercase text-xs">Salvar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Table of Items */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white border-2 border-black overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-slate-50 border-b-2 border-black text-[10px] font-black uppercase tracking-widest text-slate-500">
                  <th className="px-6 py-4">Insumo</th>
                  <th className="px-6 py-4 text-center">Estoque</th>
                  <th className="px-6 py-4 text-right">Valor</th>
                  <th className="px-6 py-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <p className="font-bold">{item.name}</p>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">{item.category}</span>
                    </td>
                    <td className="px-6 py-4 text-center font-black">
                      {item.quantity} <span className="text-slate-300">{item.unit}</span>
                    </td>
                    <td className="px-6 py-4 text-right font-black">R$ {item.unitPrice.toFixed(2)}</td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button onClick={() => setItemModal({ open: true, data: item })} className="text-slate-400 hover:text-black">
                        <span className="material-symbols-outlined text-lg">edit</span>
                      </button>
                      <button onClick={() => removeItem(item.id)} className="text-slate-400 hover:text-rose-600">
                        <span className="material-symbols-outlined text-lg">delete</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Suppliers Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <h3 className="text-xl font-bold uppercase tracking-tighter border-b border-black pb-2">Fornecedores Parceiros</h3>
          <div className="space-y-3">
            {suppliers.map((sup) => (
              <div key={sup.id} className="border border-slate-200 p-4 bg-white flex justify-between items-center group hover:border-black transition-all">
                <div className="flex items-center gap-3">
                  <div className="size-10 bg-black text-white flex items-center justify-center font-black text-xs">{sup.initials}</div>
                  <div>
                    <p className="font-bold text-sm leading-none">{sup.name}</p>
                    <p className="text-[9px] text-slate-400 uppercase font-black mt-1">{sup.category}</p>
                  </div>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => setSupModal({ open: true, data: sup })} className="p-1 hover:bg-slate-100"><span className="material-symbols-outlined text-sm">edit</span></button>
                  <button onClick={() => removeSup(sup.id)} className="p-1 hover:bg-rose-50 text-rose-500"><span className="material-symbols-outlined text-sm">delete</span></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stock;
