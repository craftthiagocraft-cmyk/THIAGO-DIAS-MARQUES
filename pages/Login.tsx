
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 animate-in fade-in duration-700">
      <header className="mb-12 text-center">
        <div className="flex items-center justify-center gap-4 mb-3">
          <div className="bg-black p-3 flex items-center justify-center">
            <span className="material-symbols-outlined text-white font-bold text-4xl">restaurant</span>
          </div>
          <h1 className="text-4xl font-black tracking-tighter">Far Away</h1>
        </div>
        <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.3em]">SISTEMA DE GESTÃO PROFISSIONAL</p>
      </header>

      <main className="w-full max-w-[440px]">
        <div className="border border-slate-200 p-10 bg-white shadow-2xl space-y-8">
          <div>
            <h2 className="text-2xl font-black mb-2">Bem-vindo de volta</h2>
            <p className="text-slate-500 text-sm font-medium">Acesse o painel administrativo para gerenciar seu restaurante.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest" htmlFor="email">E-mail</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl group-focus-within:text-black transition-colors">mail</span>
                <input 
                  type="email" 
                  id="email"
                  placeholder="seu@restaurante.com"
                  className="w-full pl-11 pr-4 py-4 border border-black text-sm focus:ring-1 focus:ring-black outline-none placeholder-slate-300 font-medium"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest" htmlFor="password">Senha</label>
                <a href="#" className="text-[10px] font-black uppercase text-black hover:underline">Esqueceu a senha?</a>
              </div>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl group-focus-within:text-black transition-colors">lock</span>
                <input 
                  type="password" 
                  id="password"
                  placeholder="••••••••"
                  className="w-full pl-11 pr-12 py-4 border border-black text-sm focus:ring-1 focus:ring-black outline-none placeholder-slate-300 font-medium"
                  required
                />
                <button type="button" className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-300 hover:text-black transition-colors">
                  <span className="material-symbols-outlined">visibility</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" id="remember" className="size-4 border border-black text-black focus:ring-black rounded-none" />
              <label htmlFor="remember" className="text-xs text-slate-600 font-medium">Manter conectado neste dispositivo</label>
            </div>

            <button type="submit" className="w-full bg-black text-white h-14 font-black text-sm uppercase flex items-center justify-center gap-2 hover:bg-zinc-800 active:scale-[0.99] transition-all tracking-[0.1em]">
              ENTRAR NO SISTEMA
              <span className="material-symbols-outlined font-bold">arrow_forward</span>
            </button>
          </form>

          <div className="relative flex items-center gap-4 py-2">
            <div className="h-px bg-slate-100 flex-1"></div>
            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Acesso Rápido</span>
            <div className="h-px bg-slate-100 flex-1"></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="h-12 border border-slate-200 flex items-center justify-center gap-2 text-[10px] font-black uppercase hover:bg-slate-50">
              <span className="material-symbols-outlined text-lg">qr_code_scanner</span>
              QR Code
            </button>
            <button className="h-12 border border-slate-200 flex items-center justify-center gap-2 text-[10px] font-black uppercase hover:bg-slate-50">
              <span className="material-symbols-outlined text-lg">badge</span>
              Crachá
            </button>
          </div>
        </div>
      </main>

      <footer className="mt-12 text-center space-y-6">
        <div className="flex items-center justify-center gap-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">
          <a href="#" className="hover:text-black transition-colors flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">support_agent</span> Suporte
          </a>
          <a href="#" className="hover:text-black transition-colors flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">description</span> Termos
          </a>
          <a href="#" className="hover:text-black transition-colors flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">shield</span> Privacidade
          </a>
        </div>
        <p className="text-[9px] text-slate-300 font-bold uppercase tracking-[0.3em]">© 2024 FAR AWAY SOLUTIONS. TODOS OS DIREITOS RESERVADOS.</p>
      </footer>
    </div>
  );
};

export default Login;
