
import React from 'react';
import { Establishment } from '../types';

interface EstablishmentCardProps {
  establishment: Establishment;
  onBook: (id: string) => void;
  isFem?: boolean;
}

const EstablishmentCard: React.FC<EstablishmentCardProps> = ({ establishment, onBook, isFem }) => {
  const themeColor = isFem ? 'rose-400' : 'violet-600';
  const themeBtn = isFem ? 'bg-rose-400 hover:bg-rose-300' : 'bg-white text-black hover:bg-violet-600 hover:text-white';

  return (
    <div className={`bg-[#1E293B] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-3xl hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all duration-500 group flex flex-col h-full hover:-translate-y-2`}>
      <div className="relative h-56 overflow-hidden">
        <img 
          src={establishment.imageUrl} 
          alt={establishment.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-6 left-6">
          <span className="px-4 py-1.5 bg-black/50 backdrop-blur-md rounded-full text-[9px] font-black text-white shadow-sm uppercase tracking-[0.2em] border border-white/10">
            {establishment.type}
          </span>
        </div>
      </div>
      
      <div className="p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className={`font-black text-xl leading-tight text-white italic tracking-tighter transition-colors uppercase group-hover:text-${isFem ? 'rose-300' : 'violet-400'}`}>
            {establishment.name}
          </h3>
          <div className="flex items-center gap-1.5 text-amber-500">
            <span className="text-sm font-black italic">★ {establishment.rating}</span>
          </div>
        </div>
        
        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-6 line-clamp-1">{establishment.address}</p>

        <div className="bg-slate-900/50 rounded-3xl p-6 mb-8 mt-auto border border-white/5 relative overflow-hidden">
          <div className={`absolute top-0 right-0 w-16 h-16 ${isFem ? 'bg-rose-400/10' : 'bg-emerald-500/10'} rounded-full blur-xl`}></div>
          <div className="flex justify-between items-end relative z-10">
            <div>
              <p className="text-[9px] text-slate-500 font-black uppercase tracking-[0.2em] mb-1">CarePass Rate</p>
              <p className="text-3xl font-black text-white italic tracking-tighter">
                R$ {establishment.memberPrice.toFixed(0)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-slate-600 line-through font-bold italic">R$ {establishment.marketPrice.toFixed(0)}</p>
              <p className={`text-[10px] ${isFem ? 'text-rose-300' : 'text-emerald-400'} font-black uppercase italic`}>
                OFF {Math.round(((establishment.marketPrice - establishment.memberPrice) / establishment.marketPrice) * 100)}%
              </p>
            </div>
          </div>
        </div>

        <button 
          onClick={() => onBook(establishment.id)}
          className={`w-full py-5 ${themeBtn} text-[11px] font-black uppercase tracking-[0.3em] rounded-2xl transition-all shadow-xl`}
        >
          Resgatar Passe
        </button>
      </div>
    </div>
  );
};

export default EstablishmentCard;
