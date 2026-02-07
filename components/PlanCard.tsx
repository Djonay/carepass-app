
import React from 'react';
import { Plan } from '../types';

interface PlanCardProps {
  plan: Plan;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

const PlanCard: React.FC<PlanCardProps> = ({ plan, isSelected, onSelect }) => {
  return (
    <div 
      className={`relative p-10 rounded-[3rem] border-2 transition-all duration-500 cursor-pointer overflow-hidden group shadow-2xl ${
        isSelected ? 'border-violet-600 bg-slate-900 shadow-violet-900/20' : 'border-white/5 bg-slate-900/50 hover:border-violet-900/40'
      }`}
      onClick={() => onSelect(plan.id)}
    >
      <div className={`w-16 h-16 rounded-[1.5rem] mb-10 flex items-center justify-center ${plan.color.replace('bg-', 'bg-opacity-20 text-').replace('text-', 'bg-')} transition-all group-hover:scale-110 shadow-lg`}>
        <span className="text-2xl font-black italic">
          {plan.name.charAt(0)}
        </span>
      </div>

      <h3 className="text-3xl font-black mb-1 text-white italic tracking-tighter">{plan.name}</h3>
      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-violet-400 mb-8 opacity-80">Membership Tier</p>

      <ul className="space-y-6 mb-12">
        {plan.benefits.map((benefit, idx) => (
          <li key={idx} className="flex items-center gap-4 text-sm font-bold text-slate-400">
            <div className="w-5 h-5 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center shrink-0">
               <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" /></svg>
            </div>
            {benefit}
          </li>
        ))}
      </ul>

      <div className={`py-5 text-center rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all italic ${isSelected ? 'bg-violet-600 text-white shadow-xl shadow-violet-600/20' : 'bg-white/5 text-slate-500 group-hover:bg-white/10 group-hover:text-white'}`}>
        {isSelected ? 'Sua Categoria' : 'Categoria Superior'}
      </div>
    </div>
  );
};

export default PlanCard;
