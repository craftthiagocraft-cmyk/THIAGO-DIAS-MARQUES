
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { MOCK_SALES } from '../constants';
import { OrderStatus } from '../types';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  
  const categoryData = [
    { name: 'Bebidas', value: 4200 },
    { name: 'Pratos', value: 6800 },
    { name: 'Sobremesas', value: 2100 },
    { name: 'Entradas', value: 3500 },
  ];

  const pieData = [
    { name: 'Filé Mignon', value: 42 },
    { name: 'Salmão Grelhado', value: 26 },
    { name: 'Risoto Funghi', value: 32 },
  ];

  const COLORS = ['#000000', '#333333', '#666666'];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black tracking-tight">Dashboard Principal</h2>
          <p className="text-slate-500">Bem-vindo de volta! Aqui está o resumo de hoje.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-slate-50 p-1 border border-black h-10">
            <button className="px-4 text-xs font-bold bg-white shadow-sm border border-black/10">Hoje</button>
            <button className="px-4 text-xs font-bold text-slate-500">Semana</button>
            <button className="px-4 text-xs font-bold text-slate-500">Mês</button>
          </div>
          <button className="h-10 px-4 bg-black text-white flex items-center gap-2 text-xs font-bold hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined text-sm">file_download</span>
            EXPORTAR PDF
          </button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="border border-black p-6 bg-white flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="size-10 bg-slate-50 flex items-center justify-center border border-black/5">
              <span className="material-symbols-outlined text-black">payments</span>
            </div>
            <div className="flex items-center gap-1 bg-green-50 text-green-600 px-2 py-1 text-[10px] font-black uppercase">
              <span className="material-symbols-outlined text-xs">trending_up</span> 12.5%
            </div>
          </div>
          <div className="mt-4">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Faturamento Total</p>
            <h3 className="text-3xl font-black mt-1">R$ 12.450,00</h3>
          </div>
        </div>

        <div className="border border-black p-6 bg-white flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="size-10 bg-slate-50 flex items-center justify-center border border-black/5">
              <span className="material-symbols-outlined text-black">confirmation_number</span>
            </div>
            <div className="flex items-center gap-1 bg-green-50 text-green-600 px-2 py-1 text-[10px] font-black uppercase">
              <span className="material-symbols-outlined text-xs">trending_up</span> 3.2%
            </div>
          </div>
          <div className="mt-4">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Ticket Médio</p>
            <h3 className="text-3xl font-black mt-1">R$ 85,27</h3>
          </div>
        </div>

        <div className="border border-black p-6 bg-white flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="size-10 bg-slate-50 flex items-center justify-center border border-black/5">
              <span className="material-symbols-outlined text-black">shopping_cart</span>
            </div>
            <div className="flex items-center gap-1 bg-rose-50 text-rose-600 px-2 py-1 text-[10px] font-black uppercase">
              <span className="material-symbols-outlined text-xs">trending_down</span> 1.4%
            </div>
          </div>
          <div className="mt-4">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Total de Pedidos</p>
            <h3 className="text-3xl font-black mt-1">146</h3>
          </div>
        </div>
      </div>

      {/* Visualizations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 border border-black p-8 bg-white">
          <div className="flex justify-between items-center mb-10">
            <h4 className="text-xl font-bold">Vendas por Categoria</h4>
            <select className="bg-slate-50 border border-black/10 text-[10px] font-bold py-1 px-3 uppercase tracking-wider">
              <option>Últimos 7 dias</option>
              <option>Hoje</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700 }} />
                <YAxis hide />
                <Tooltip cursor={{ fill: '#f1f5f9' }} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#000000' : '#e2e8f0'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="border border-black p-8 bg-white flex flex-col">
          <h4 className="text-xl font-bold mb-10">Pratos Mais Vendidos</h4>
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="relative size-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-black">68%</span>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Main Course</p>
              </div>
            </div>
            <div className="w-full mt-10 space-y-4">
              {pieData.map((item, index) => (
                <div key={item.name} className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full" style={{ backgroundColor: COLORS[index] }}></span>
                    <span className="text-xs font-bold text-slate-600">{item.name}</span>
                  </div>
                  <span className="text-xs font-black">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Latest Sales Table */}
      <section className="border border-black bg-white overflow-hidden">
        <div className="p-6 border-b border-black flex justify-between items-center">
          <h4 className="text-xl font-bold">Últimas Vendas</h4>
          <button 
            onClick={() => navigate('/orders')}
            className="text-xs font-bold uppercase tracking-widest hover:underline"
          >
            Ver Tudo
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
                <th className="px-6 py-4">ID Pedido</th>
                <th className="px-6 py-4">Data/Hora</th>
                <th className="px-6 py-4">Item Principal</th>
                <th className="px-6 py-4">Mesa</th>
                <th className="px-6 py-4">Valor</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_SALES.map((sale) => (
                <tr key={sale.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-mono text-[10px] font-bold">{sale.id}</td>
                  <td className="px-6 py-4 text-xs text-slate-500">{sale.timestamp}</td>
                  <td className="px-6 py-4 text-xs font-bold">{sale.item}</td>
                  <td className="px-6 py-4 text-xs">{sale.table}</td>
                  <td className="px-6 py-4 text-xs font-black">R$ {sale.unitPrice.toFixed(2).replace('.', ',')}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-block px-2 py-0.5 text-[10px] font-black uppercase tracking-tighter border ${
                      sale.status === OrderStatus.PAID ? 'bg-black text-white border-black' :
                      sale.status === OrderStatus.PREPARING ? 'bg-white text-black border-black' :
                      'bg-slate-100 text-slate-500 border-slate-200'
                    }`}>
                      {sale.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <footer className="mt-8 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
        <p>© 2024 Far Away SaaS. Todos os direitos reservados.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-black transition-colors">Suporte</a>
          <a href="#" className="hover:text-black transition-colors">Privacidade</a>
          <a href="#" className="hover:text-black transition-colors">Termos</a>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
