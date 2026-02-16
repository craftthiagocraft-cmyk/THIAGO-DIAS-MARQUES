
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const Reports: React.FC = () => {
  const data = [
    { name: 'Jan', sales: 4000, profit: 2400 },
    { name: 'Fev', sales: 3000, profit: 1398 },
    { name: 'Mar', sales: 2000, profit: 9800 },
    { name: 'Abr', sales: 2780, profit: 3908 },
    { name: 'Mai', sales: 1890, profit: 4800 },
    { name: 'Jun', sales: 2390, profit: 3800 },
    { name: 'Jul', sales: 3490, profit: 4300 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black tracking-tight">Relatórios Detalhados</h2>
          <p className="text-slate-500 text-sm">Análise profunda de performance e saúde financeira do seu negócio.</p>
        </div>
        <div className="flex gap-2">
          <button className="h-10 px-4 border border-black text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-slate-50 transition-colors">
            <span className="material-symbols-outlined text-sm">calendar_month</span>
            Filtrar Período
          </button>
          <button className="h-10 px-4 bg-black text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-zinc-800 transition-colors">
            <span className="material-symbols-outlined text-sm">picture_as_pdf</span>
            Gerar Relatório Completo
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="border border-black p-8 bg-white space-y-6">
          <div className="flex justify-between items-center">
            <h4 className="text-xl font-bold uppercase tracking-tighter">Fluxo de Vendas</h4>
            <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-1 uppercase tracking-widest">Estável</span>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#000" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#000" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700 }} />
                <YAxis hide />
                <Tooltip />
                <Area type="monotone" dataKey="sales" stroke="#000" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="border border-black p-8 bg-white space-y-6">
          <div className="flex justify-between items-center">
            <h4 className="text-xl font-bold uppercase tracking-tighter">Lucro Líquido</h4>
            <span className="text-[10px] font-black text-rose-600 bg-rose-50 px-2 py-1 uppercase tracking-widest">+18.2%</span>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700 }} />
                <YAxis hide />
                <Tooltip />
                <Line type="stepAfter" dataKey="profit" stroke="#000" strokeWidth={3} dot={{ r: 4, fill: '#000' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Custo de Mercadoria (CMV)', value: '32.5%', sub: 'Dentro da meta', color: 'text-black' },
          { label: 'Ticket Médio Semanal', value: 'R$ 142,50', sub: '+R$ 12,00 vs semana ant.', color: 'text-black' },
          { label: 'Taxa de Cancelamento', value: '1.4%', sub: 'Redução de 0.8%', color: 'text-emerald-600' },
        ].map((item, i) => (
          <div key={i} className="border border-black p-6 bg-white">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{item.label}</p>
            <h5 className={`text-2xl font-black ${item.color}`}>{item.value}</h5>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tight mt-2">{item.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reports;
