
import React, { useState } from 'react';
import { MOCK_STAFF } from '../constants';
import { StaffStatus, StaffMember } from '../types';

const Team: React.FC = () => {
  const [staffList, setStaffList] = useState<StaffMember[]>(MOCK_STAFF);
  const [modal, setModal] = useState<{open: boolean, data?: StaffMember | null}>({ open: false });

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newMember: StaffMember = {
      id: modal.data?.id || Math.random().toString(36).substr(2, 9),
      name: formData.get('name') as string,
      role: formData.get('role') as string,
      shift: formData.get('shift') as string,
      contact: formData.get('contact') as string,
      status: StaffStatus.ACTIVE,
      hiredDate: modal.data?.hiredDate || new Date().toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' }),
      avatar: modal.data?.avatar || `https://picsum.photos/seed/${Math.random()}/100/100`,
    };

    if (modal.data) {
      setStaffList(staffList.map(s => s.id === modal.data?.id ? newMember : s));
    } else {
      setStaffList([newMember, ...staffList]);
    }
    setModal({ open: false });
  };

  const deleteStaff = (id: string) => {
    if(confirm('Remover funcionário da base de dados?')) {
      setStaffList(staffList.filter(s => s.id !== id));
    }
  };

  return (
    <div className="space-y-8 animate-in zoom-in-95 duration-500 relative">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight">Gestão de Equipe</h1>
          <p className="text-slate-500 mt-1">Controle de colaboradores e escalas operacionais.</p>
        </div>
        <button 
          onClick={() => setModal({ open: true })}
          className="bg-black text-white h-12 px-6 font-black text-[10px] uppercase tracking-widest flex items-center gap-2 hover:bg-zinc-800 transition-all"
        >
          <span className="material-symbols-outlined text-lg">person_add</span>
          Novo Colaborador
        </button>
      </header>

      {modal.open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white border-2 border-black w-full max-w-md p-8 animate-in zoom-in-95">
            <h3 className="text-2xl font-black mb-6 uppercase tracking-tighter">Cadastro de Equipe</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400">Nome Completo</label>
                <input name="name" defaultValue={modal.data?.name} className="w-full border-black border-2 p-3 font-bold" required />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400">Cargo</label>
                <input name="role" defaultValue={modal.data?.role} className="w-full border-black border-2 p-3 font-bold" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">Turno</label>
                  <select name="shift" defaultValue={modal.data?.shift} className="w-full border-black border-2 p-3 font-bold">
                    <option>Manhã</option>
                    <option>Tarde</option>
                    <option>Noite</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">Contato</label>
                  <input name="contact" defaultValue={modal.data?.contact} className="w-full border-black border-2 p-3 font-bold" placeholder="(00) 00000-0000" required />
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setModal({ open: false })} className="flex-1 h-12 border border-slate-200 font-bold uppercase text-xs">Cancelar</button>
                <button type="submit" className="flex-1 h-12 bg-black text-white font-black uppercase text-xs">Confirmar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white border-2 border-black overflow-hidden shadow-xl">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b-2 border-black text-slate-500 text-[10px] font-black uppercase tracking-widest">
              <th className="px-6 py-4">Colaborador</th>
              <th className="px-6 py-4">Cargo / Turno</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {staffList.map((staff) => (
              <tr key={staff.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={staff.avatar} className="size-10 border border-black grayscale" />
                    <div>
                      <p className="font-bold text-sm leading-none">{staff.name}</p>
                      <p className="text-[9px] text-slate-400 font-black uppercase mt-1">Desde {staff.hiredDate}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm font-bold">{staff.role}</p>
                  <p className="text-[10px] text-slate-400 font-black uppercase">{staff.shift}</p>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-0.5 text-[10px] font-black uppercase border ${staff.status === StaffStatus.ACTIVE ? 'bg-black text-white border-black' : 'text-slate-300 border-slate-200'}`}>
                    {staff.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button onClick={() => setModal({ open: true, data: staff })} className="text-slate-400 hover:text-black">
                    <span className="material-symbols-outlined text-lg">edit</span>
                  </button>
                  <button onClick={() => deleteStaff(staff.id)} className="text-slate-400 hover:text-rose-600">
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

export default Team;
