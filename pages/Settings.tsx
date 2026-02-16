
import React, { useState } from 'react';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('perfil');

  const tabs = [
    { id: 'perfil', label: 'Perfil do Restaurante', icon: 'storefront' },
    { id: 'operacional', label: 'Operacional', icon: 'settings_input_component' },
    { id: 'seguranca', label: 'Segurança & Equipe', icon: 'security' },
    { id: 'pagamentos', label: 'Pagamentos', icon: 'credit_card' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-black tracking-tight">Configurações do Sistema</h2>
        <p className="text-slate-500 text-sm">Gerencie as preferências globais da sua unidade Far Away.</p>
      </header>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Navigation Sidebar */}
        <div className="lg:w-64 shrink-0">
          <div className="flex flex-col space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-widest transition-all ${
                  activeTab === tab.id 
                    ? 'bg-black text-white' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-black'
                }`}
              >
                <span className="material-symbols-outlined text-lg">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="flex-1 border border-black p-8 bg-white">
          {activeTab === 'perfil' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-left-2 duration-300">
              <div className="flex items-center gap-6">
                <div className="size-24 bg-slate-100 border-2 border-dashed border-black/10 flex flex-col items-center justify-center text-slate-400 cursor-pointer hover:border-black hover:text-black transition-all">
                  <span className="material-symbols-outlined">add_a_photo</span>
                  <span className="text-[8px] font-black uppercase mt-1 tracking-widest">Logo</span>
                </div>
                <div>
                  <h4 className="text-lg font-bold">Identidade Visual</h4>
                  <p className="text-xs text-slate-500">PNG ou JPG de até 5MB. Recomendado 512x512px.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Nome Fantasia</label>
                  <input type="text" defaultValue="Far Away Gourmet" className="w-full border-black border-2 px-4 py-3 text-sm focus:ring-0 focus:border-black outline-none font-bold" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Razão Social</label>
                  <input type="text" defaultValue="Far Away Alimentos LTDA" className="w-full border-black border-2 px-4 py-3 text-sm focus:ring-0 focus:border-black outline-none font-bold" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">CNPJ</label>
                  <input type="text" defaultValue="00.000.000/0001-00" className="w-full border-black border-2 px-4 py-3 text-sm focus:ring-0 focus:border-black outline-none font-bold" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Telefone de Contato</label>
                  <input type="text" defaultValue="(11) 3333-4444" className="w-full border-black border-2 px-4 py-3 text-sm focus:ring-0 focus:border-black outline-none font-bold" />
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 flex justify-end gap-3">
                <button className="h-12 px-6 border border-slate-200 text-xs font-bold uppercase tracking-widest hover:bg-slate-50">Cancelar</button>
                <button className="h-12 px-8 bg-black text-white text-xs font-black uppercase tracking-widest hover:bg-zinc-800 transition-colors">Salvar Alterações</button>
              </div>
            </div>
          )}

          {activeTab !== 'perfil' && (
            <div className="h-64 flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in duration-300">
              <div className="size-16 bg-slate-50 rounded-full flex items-center justify-center border border-black/5">
                <span className="material-symbols-outlined text-slate-300 text-3xl">construction</span>
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest">Funcionalidade em desenvolvimento</h4>
                <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">Esta seção das configurações está sendo otimizada e estará disponível na próxima atualização do sistema.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
