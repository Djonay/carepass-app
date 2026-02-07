
import React, { useState } from 'react';

const PartnerDashboard: React.FC = () => {
  const [powerHours, setPowerHours] = useState(['SEG-10:00', 'TER-14:00', 'QUA-11:00', 'QUI-09:00', 'QUI-10:00']);
  const [monthlyGoal, setMonthlyGoal] = useState(200);
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  
  const stats = {
    revenue: 12450.00,
    cuts: 158,
    neighborhoods: [
      { name: 'Itaim Bibi', value: 42 },
      { name: 'Pinheiros', value: 28 },
      { name: 'Vila Madalena', value: 15 },
      { name: 'Brooklin', value: 15 }
    ],
    ages: [
      { range: '18-24', value: 12 },
      { range: '25-34', value: 62 },
      { range: '35-44', value: 18 },
      { range: '45+', value: 8 }
    ]
  };

  const toggleHour = (id: string) => {
    setPowerHours(prev => prev.includes(id) ? prev.filter(h => h !== id) : [...prev, id]);
  };

  const handleGoalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditingGoal(false);
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      {/* Top Header - Global Status */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-slate-900/40 p-10 rounded-[3rem] border border-white/5 shadow-2xl">
        <div>
          <h2 className="text-4xl font-black text-white italic tracking-tighter mb-2">Partner Hub.</h2>
          <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.2em]">Painel de Gestão para Estabelecimentos</p>
        </div>
        <div className="flex gap-4">
          <div className="px-6 py-3 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl hidden sm:block">
            <span className="text-[10px] font-black uppercase text-emerald-400 block mb-1">Rede CarePass</span>
            <span className="text-sm font-black text-white flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              ONLINE & VISÍVEL
            </span>
          </div>
          <button className="px-8 py-3 bg-violet-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-violet-500 transition-all shadow-xl shadow-violet-900/20">
            Exportar Dados
          </button>
        </div>
      </div>

      {/* Primary Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="bg-slate-900 p-8 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-violet-600/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 block mb-4">Receita Total</span>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-5xl font-black text-white italic tracking-tighter leading-none">R$ {stats.revenue.toLocaleString()}</span>
          </div>
          <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">+R$ 1.420 este mês</p>
        </div>

        <div className="bg-slate-900 p-8 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="flex justify-between items-start mb-4">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Meta de Clientes</span>
            <button onClick={() => setIsEditingGoal(true)} className="text-[9px] font-black text-violet-400 hover:underline uppercase tracking-widest">Editar</button>
          </div>
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-5xl font-black text-white italic tracking-tighter leading-none">{stats.cuts}</span>
            <span className="text-slate-500 text-sm font-black uppercase tracking-widest italic">/ {monthlyGoal}</span>
          </div>
          <div className="space-y-2">
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)] transition-all duration-1000" style={{ width: `${(stats.cuts / monthlyGoal) * 100}%` }}></div>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 bg-gradient-to-br from-violet-600 to-indigo-700 p-10 rounded-[3rem] shadow-2xl flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div>
            <h3 className="text-3xl font-black text-white italic tracking-tighter mb-2 leading-tight">Insight de Ociosidade.</h3>
            <p className="text-indigo-100 font-medium text-base max-w-sm">Notamos alta ociosidade nas Quartas-feiras às 15:00. Ativar 2 Power Hours aqui pode gerar R$ 800 extras esta semana.</p>
          </div>
          <div className="mt-8 flex items-center gap-4">
            <button className="px-6 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-[9px] font-black uppercase tracking-widest transition-all">Ativar Agora</button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Agenda Control - Power Hours */}
        <div className="lg:col-span-2 bg-slate-900 rounded-[3.5rem] p-12 border border-white/5 shadow-3xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-12">
            <div>
              <h3 className="text-3xl font-black text-white italic tracking-tighter">Power Hours.</h3>
              <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-2">Escolha horários específicos para CarePass</p>
            </div>
            <div className="bg-emerald-500/10 text-emerald-400 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-emerald-500/20 italic">
              Algoritmo de Atração Ativo
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-6">
            {['SEG', 'TER', 'QUA', 'QUI', 'SEX'].map((day) => (
              <div key={day} className="space-y-4">
                <span className="text-xs font-black text-slate-400 block text-center mb-4 border-b border-white/5 pb-2 uppercase tracking-[0.2em] italic">{day}</span>
                <div className="flex flex-col gap-2">
                  {['09:00', '10:00', '11:00', '14:00', '15:00', '18:00'].map((hour) => {
                    const id = `${day}-${hour}`;
                    const isActive = powerHours.includes(id);
                    return (
                      <button 
                        key={hour}
                        onClick={() => toggleHour(id)}
                        className={`w-full py-4 rounded-2xl text-[10px] font-black transition-all border-2 ${isActive ? 'bg-violet-600 border-violet-600 text-white shadow-xl scale-105' : 'bg-slate-800/40 border-white/5 text-slate-600 hover:border-slate-500'}`}
                      >
                        {hour}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Demographics / Insights */}
        <div className="bg-slate-900 rounded-[3.5rem] p-12 border border-white/5 shadow-3xl flex flex-col justify-between">
          <div className="space-y-12">
            <div>
              <h3 className="text-2xl font-black text-white italic tracking-tighter mb-8 flex items-center gap-3">
                <div className="w-2 h-6 bg-emerald-500 rounded-full"></div>
                Perfil dos Clientes
              </h3>
              
              <div className="space-y-10">
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Bairros de Origem</span>
                  </div>
                  <div className="space-y-5">
                    {stats.neighborhoods.map(n => (
                      <div key={n.name}>
                        <div className="flex justify-between text-[11px] font-black mb-2 italic">
                          <span>{n.name}</span>
                          <span className="text-white">{n.value}%</span>
                        </div>
                        <div className="w-full bg-slate-800/50 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-emerald-500 h-full rounded-full transition-all duration-1000" style={{ width: `${n.value}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Faixa Etária</span>
                  </div>
                  <div className="flex items-end justify-between h-28 gap-3 pt-4">
                    {stats.ages.map(a => (
                      <div key={a.range} className="flex-grow flex flex-col items-center gap-3 group">
                        <div className="relative w-full flex flex-col justify-end">
                          <div className="w-full bg-violet-600/10 rounded-t-xl absolute bottom-0 h-full group-hover:bg-violet-600/20 transition-all"></div>
                          <div className="w-full bg-violet-600 rounded-t-xl transition-all relative z-10 group-hover:bg-violet-400" style={{ height: `${a.value * 1.2}px` }}></div>
                        </div>
                        <span className="text-[8px] font-black text-slate-500 uppercase tracking-tighter italic">{a.range}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Goal Edit Modal */}
      {isEditingGoal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-[#1E293B] rounded-[3rem] w-full max-w-sm p-10 border border-white/10 shadow-3xl">
            <h3 className="text-3xl font-black text-white italic tracking-tighter mb-2">Meta Mensal.</h3>
            <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest mb-8">Defina quantos atendimentos deseja atingir via CarePass</p>
            <form onSubmit={handleGoalSubmit} className="space-y-6">
              <input required type="number" className="w-full h-16 bg-slate-800 border-2 border-white/5 rounded-2xl px-6 text-white font-black text-2xl outline-none" value={monthlyGoal} onChange={(e) => setMonthlyGoal(Number(e.target.value))} />
              <div className="flex gap-4">
                <button type="button" onClick={() => setIsEditingGoal(false)} className="flex-1 py-4 bg-slate-800 text-white font-black uppercase text-xs tracking-widest rounded-xl">Sair</button>
                <button type="submit" className="flex-1 py-4 bg-violet-600 text-white font-black uppercase text-xs tracking-widest rounded-xl">Salvar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PartnerDashboard;
