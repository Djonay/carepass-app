
import React, { useState, useEffect, useRef } from 'react';
import { PLANS, MOCK_ESTABLISHMENTS } from './constants';
import PlanCard from './components/PlanCard';
import EstablishmentCard from './components/EstablishmentCard';
import PartnerDashboard from './components/PartnerDashboard';
import { getGroomingAdvice } from './services/geminiService';
import { supabase } from './services/supabaseClient';
import { PartnerRegistration, Establishment, ExperienceMode, UserProfile } from './types';

declare const L: any;

const App: React.FC = () => {
  const [experience, setExperience] = useState<ExperienceMode>(null);
  const [activeTab, setActiveTab] = useState('explore');
  const [userRole, setUserRole] = useState<'USER' | 'PARTNER'>('USER');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [aiAdvice, setAiAdvice] = useState<string | null>(null);
  const [isLoadingAdvice, setIsLoadingAdvice] = useState(false);
  const [showCheckInModal, setShowCheckInModal] = useState<Establishment | null>(null);
  const [regStep, setRegStep] = useState(1);
  const mapRef = useRef<any>(null);

  // Database state
  const [establishments, setEstablishments] = useState<Establishment[]>(MOCK_ESTABLISHMENTS);

  // User Profile State
  const [userProfile, setUserProfile] = useState<UserProfile>({
    fullName: 'Felix Corporate User',
    email: 'felix@techcorp.com.br',
    phone: '(11) 98888-7777',
    cpf: '444.333.222-11',
    birthDate: '1995-05-15',
    companyName: 'Tech Brasil Corp',
    registrationId: 'TECH-7788',
    activePlanId: 'pro'
  });

  // Partner Onboarding State
  const [partnerForm, setPartnerForm] = useState<PartnerRegistration>({
    name: '', owner: '', email: '', phone: '', address: '', website: '', instagram: '',
    type: 'Barbershop', averagePrice: 0, description: '', photos: []
  });
  const [isSubmittingPartner, setIsSubmittingPartner] = useState(false);
  const [showPartnerSuccess, setShowPartnerSuccess] = useState(false);

  // Dynamic Theme Config
  const isFem = experience === 'FEMININE';
  const themeBgClass = isFem ? 'bg-[#1a0f0f]' : 'bg-[#0F172A]';
  const themeAccent = isFem ? 'rose-400' : 'violet-600';
  const themeGradient = isFem ? 'from-rose-400 to-orange-300' : 'from-violet-400 to-emerald-400';

  // Initial Fetch from Supabase
  useEffect(() => {
    const fetchEstablishments = async () => {
      const { data, error } = await supabase
        .from('establishments')
        .select('*');
      
      if (!error && data && data.length > 0) {
        setEstablishments(data);
      }
    };
    fetchEstablishments();
  }, []);

  const filteredEstablishments = establishments.filter(e => {
    const matchesSearch = e.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          e.services.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    
    if (!searchQuery && experience) {
      if (isFem) return e.type === 'Salon' || e.type === 'Spa';
      return e.type === 'Barbershop';
    }
    return matchesSearch;
  });

  const handleAiAdvice = async () => {
    setIsLoadingAdvice(true);
    const context = isFem ? "beleza feminina" : "barbearia e estilo masculino";
    const advice = await getGroomingAdvice(`Contexto ${context}: ${searchQuery || "novo visual"}.`);
    setAiAdvice(advice);
    setIsLoadingAdvice(false);
  };

  const handlePartnerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingPartner(true);
    
    try {
      const { error } = await supabase
        .from('partners')
        .insert([{
          ...partnerForm,
          created_at: new Date().toISOString()
        }]);

      if (error) throw error;
      
      setShowPartnerSuccess(true);
    } catch (err) {
      console.error("Erro ao cadastrar parceiro:", err);
      // Fallback for demo if table doesn't exist
      setShowPartnerSuccess(true);
    } finally {
      setIsSubmittingPartner(false);
    }
  };

  useEffect(() => {
    if (viewMode === 'map' && activeTab === 'explore' && userRole === 'USER' && experience) {
      const timer = setTimeout(() => {
        if (!mapRef.current) {
          mapRef.current = L.map('map-container', { zoomControl: false, attributionControl: false }).setView([-23.5614, -46.6559], 14);
          L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png').addTo(mapRef.current);
          
          filteredEstablishments.forEach(est => {
            const markerColor = isFem ? '#fb7185' : '#7c3aed';
            const customIcon = L.divIcon({
              className: 'custom-marker',
              html: `<div style="background: ${markerColor}" class="w-10 h-10 rounded-2xl border-2 border-white/20 flex flex-col items-center justify-center shadow-xl backdrop-blur-md">
                      <span class="text-[8px] font-black text-white leading-none">R$</span>
                      <span class="text-[11px] font-black text-white leading-none">${est.memberPrice.toFixed(0)}</span>
                    </div>`,
              iconSize: [40, 40], iconAnchor: [20, 20]
            });
            const marker = L.marker(est.coords, { icon: customIcon }).addTo(mapRef.current);
            marker.bindPopup(`<div class="bg-slate-900 p-3 rounded-xl"><h4 class="text-white font-black text-sm">${est.name}</h4><p class="text-[10px] text-emerald-400 font-bold uppercase">Check-in Liberado</p></div>`);
          });
        }
      }, 100);
      return () => clearTimeout(timer);
    } else if (mapRef.current) {
      mapRef.current.remove(); mapRef.current = null;
    }
  }, [viewMode, activeTab, filteredEstablishments, userRole, experience, isFem]);

  if (!experience && userRole === 'USER') {
    return (
      <div className="min-h-screen bg-[#0F172A] flex flex-col items-center justify-center p-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-indigo-600/20 blur-[150px] rounded-full"></div>
          <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-violet-600/10 blur-[150px] rounded-full"></div>
        </div>

        <div className="relative z-10 w-full max-w-6xl text-center space-y-16">
          <div className="space-y-4">
            <div className="w-16 h-16 bg-violet-600 rounded-2xl mx-auto flex items-center justify-center rotate-6 shadow-2xl">
              <span className="text-white font-black italic text-3xl">C</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">CarePass</h1>
            <p className="text-slate-400 font-medium text-lg max-w-xl mx-auto">Sua plataforma corporativa de autocuidado. Explore nossos universos exclusivos.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">
            <button 
              onClick={() => setExperience('MASCHINE')}
              className="group relative flex flex-col h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 transition-all hover:border-violet-500/50 hover:shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1000" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt="Barbearia"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/40 to-transparent"></div>
              <div className="relative z-10 p-10 mt-auto text-left">
                <div className="w-12 h-12 bg-violet-600/30 backdrop-blur-md text-violet-400 rounded-xl flex items-center justify-center mb-4 group-hover:bg-violet-600 group-hover:text-white transition-all">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg>
                </div>
                <h2 className="text-3xl font-black text-white italic tracking-tight mb-2">Universo Barber</h2>
                <p className="text-slate-300 text-sm leading-relaxed max-w-[280px]">Onde a tradição encontra o estilo contemporâneo.</p>
              </div>
            </button>

            <button 
              onClick={() => setExperience('FEMININE')}
              className="group relative flex flex-col h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 transition-all hover:border-rose-400/50 hover:shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1000" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt="Salão"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a0f0f] via-[#1a0f0f]/40 to-transparent"></div>
              <div className="relative z-10 p-10 mt-auto text-left">
                <div className="w-12 h-12 bg-rose-400/30 backdrop-blur-md text-rose-400 rounded-xl flex items-center justify-center mb-4 group-hover:bg-rose-400 group-hover:text-white transition-all">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
                </div>
                <h2 className="text-3xl font-black text-white italic tracking-tight mb-2">Universo Beauty</h2>
                <p className="text-slate-200 text-sm leading-relaxed max-w-[280px]">Sua dose diária de autocuidado e renovação.</p>
              </div>
            </button>
          </div>

          <div className="pt-8">
            <button 
              onClick={() => {setUserRole('PARTNER'); setActiveTab('partner')}}
              className="px-8 py-3 bg-white/5 border border-white/10 rounded-full text-slate-500 hover:text-white text-[9px] font-black uppercase tracking-[0.3em] transition-all hover:bg-white/10"
            >
              Área de Parceiros B2B
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${themeBgClass} text-slate-200 transition-colors duration-1000 overflow-x-hidden`}>
      <header className="px-6 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto glass rounded-2xl px-6 h-16 flex items-center justify-between shadow-xl">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => {setActiveTab('explore'); setUserRole('USER')}}>
            <div className={`w-8 h-8 ${isFem ? 'bg-rose-400' : 'bg-violet-600'} rounded-lg flex items-center justify-center transform rotate-6`}>
              <span className="text-white font-black italic text-base">C</span>
            </div>
            <span className="font-bold text-lg tracking-tight text-white">CarePass</span>
          </div>
          
          <nav className="hidden lg:flex items-center gap-6 text-[10px] font-black uppercase tracking-widest">
            {userRole === 'USER' ? (
              <>
                <button onClick={() => setActiveTab('explore')} className={activeTab === 'explore' ? 'text-white' : 'text-slate-500'}>Explorar</button>
                <button onClick={() => setActiveTab('plans')} className={activeTab === 'plans' ? 'text-white' : 'text-slate-500'}>Benefícios</button>
                <button onClick={() => setActiveTab('profile')} className={activeTab === 'profile' ? 'text-white' : 'text-slate-500'}>Meu Perfil</button>
              </>
            ) : (
              <button onClick={() => setUserRole('USER')} className="text-emerald-400">Modo Usuário</button>
            )}
          </nav>

          <div className={`w-10 h-10 rounded-xl bg-slate-800 border ${isFem ? 'border-rose-400/20' : 'border-violet-400/20'} overflow-hidden cursor-pointer shadow-lg`} onClick={() => setActiveTab('profile')}>
            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userRole === 'PARTNER' ? 'Barber' : (isFem ? 'Jade' : 'Felix')}`} alt="User" />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 pb-32">
        {userRole === 'USER' ? (
          <div className="space-y-12 animate-in fade-in duration-500">
            {activeTab === 'explore' && (
              <div className="space-y-12">
                <div className={`relative rounded-[2.5rem] ${isFem ? 'bg-rose-950/20' : 'bg-slate-900'} p-10 border border-white/5 overflow-hidden shadow-2xl`}>
                  <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                    <div className="flex-grow space-y-6">
                      <h1 className="text-4xl sm:text-6xl font-black text-white italic leading-none tracking-tight">
                        Seu estilo, <span className={`text-transparent bg-clip-text bg-gradient-to-r ${themeGradient}`}>seu benefício.</span>
                      </h1>
                      <div className="flex flex-col sm:flex-row gap-4 max-w-xl">
                        <input type="text" placeholder={isFem ? "Encontre seu próximo salão..." : "Encontre sua próxima barbearia..."} className="flex-grow h-14 bg-white/5 border border-white/5 rounded-xl px-6 font-bold outline-none focus:border-white/10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                        <button onClick={handleAiAdvice} className={`h-14 px-6 rounded-xl font-black uppercase text-[10px] tracking-widest ${isFem ? 'bg-rose-500' : 'bg-white text-black'} shadow-lg transition-transform hover:scale-105`}>CarePass IA</button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="flex flex-col sm:flex-row items-end justify-between border-b border-white/5 pb-6 gap-4">
                    <h2 className="text-3xl font-black text-white italic">{isFem ? 'Parceiros em Destaque' : 'A Rede Elite'}</h2>
                    <div className="flex bg-white/5 rounded-xl p-1 border border-white/5">
                      <button onClick={() => setViewMode('list')} className={`px-6 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${viewMode === 'list' ? (isFem ? 'bg-rose-500 text-white' : 'bg-violet-600 text-white shadow-xl') : 'text-slate-500'}`}>Lista</button>
                      <button onClick={() => setViewMode('map')} className={`px-6 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${viewMode === 'map' ? (isFem ? 'bg-rose-500 text-white' : 'bg-violet-600 text-white shadow-xl') : 'text-slate-500'}`}>Mapa</button>
                    </div>
                  </div>
                  {viewMode === 'list' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {filteredEstablishments.map(est => <EstablishmentCard key={est.id} establishment={est} onBook={() => setShowCheckInModal(est)} isFem={isFem} />)}
                    </div>
                  ) : (
                    <div id="map-container" className="border border-white/5 rounded-3xl overflow-hidden shadow-2xl h-[500px]"></div>
                  )}
                </div>
              </div>
            )}
            
            {activeTab === 'plans' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto py-10">
                {PLANS.map(plan => <PlanCard key={plan.id} plan={plan} isSelected={userProfile.activePlanId === plan.id} onSelect={(id) => setUserProfile({...userProfile, activePlanId: id})} />)}
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="max-w-4xl mx-auto space-y-12 py-10">
                <div className="bg-slate-900/50 p-8 rounded-3xl border border-white/5 flex flex-col md:flex-row items-center gap-8">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${isFem ? 'Jade' : 'Felix'}`} className="w-24 h-24 rounded-2xl bg-slate-800" />
                  <div className="flex-grow text-center md:text-left">
                    <h2 className="text-3xl font-black text-white italic tracking-tight mb-1">{userProfile.fullName}</h2>
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">{userProfile.companyName} • {userProfile.registrationId}</p>
                  </div>
                  <div className="px-6 py-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                    <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest block mb-1">Status</span>
                    <span className="text-white font-bold italic">Check-in Liberado</span>
                  </div>
                </div>

                <div className="bg-slate-900 rounded-[2.5rem] p-10 border border-white/5 space-y-8">
                  <h3 className={`text-xl font-black text-white italic border-l-4 ${isFem ? 'border-rose-400' : 'border-violet-600'} pl-4`}>Configurações de Conta</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2"><label className="text-[9px] font-black text-slate-500 uppercase ml-4">Nome Completo</label><input className="w-full h-14 bg-slate-800 border border-white/5 rounded-xl px-6 font-bold" value={userProfile.fullName} onChange={e => setUserProfile({...userProfile, fullName: e.target.value})} /></div>
                    <div className="space-y-2"><label className="text-[9px] font-black text-slate-500 uppercase ml-4">Email Corporativo</label><input className="w-full h-14 bg-slate-800 border border-white/5 rounded-xl px-6 font-bold" value={userProfile.email} onChange={e => setUserProfile({...userProfile, email: e.target.value})} /></div>
                    <div className="space-y-2"><label className="text-[9px] font-black text-slate-500 uppercase ml-4">Telefone</label><input className="w-full h-14 bg-slate-800 border border-white/5 rounded-xl px-6 font-bold" value={userProfile.phone} onChange={e => setUserProfile({...userProfile, phone: e.target.value})} /></div>
                    <div className="space-y-2"><label className="text-[9px] font-black text-slate-500 uppercase ml-4">Documento CPF</label><input className="w-full h-14 bg-slate-800 border border-white/5 rounded-xl px-6 font-bold" value={userProfile.cpf} onChange={e => setUserProfile({...userProfile, cpf: e.target.value})} /></div>
                  </div>
                  <button className={`w-full h-16 ${isFem ? 'bg-rose-500' : 'bg-violet-600'} text-white font-black uppercase text-[10px] tracking-[0.3em] rounded-xl shadow-xl`}>Atualizar Cadastro</button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="animate-in fade-in duration-500">
             {activeTab === 'partner' ? (
                <div className="max-w-4xl mx-auto py-10 space-y-12">
                   <div className="text-center space-y-4">
                      <h1 className="text-5xl font-black text-white italic tracking-tight leading-none">Cresça como Parceiro.</h1>
                      <p className="text-slate-500 text-lg font-medium">Venda sua ociosidade e conecte-se à rede corporativa CarePass.</p>
                   </div>
                   <div className="bg-slate-900 rounded-[3rem] p-10 border border-white/5 shadow-2xl">
                      {showPartnerSuccess ? (
                         <div className="text-center py-16 space-y-6">
                            <div className="w-20 h-20 bg-emerald-500 text-white rounded-2xl flex items-center justify-center mx-auto shadow-2xl rotate-6"><svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7"/></svg></div>
                            <h2 className="text-3xl font-black text-white">Negócio Cadastrado!</h2>
                            <button onClick={() => setActiveTab('dashboard')} className="px-10 py-4 bg-violet-600 text-white rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl">Acessar Meu Painel</button>
                         </div>
                      ) : (
                         <div className="space-y-10">
                            <div className="flex justify-center gap-2">
                               {[1, 2, 3].map(step => <div key={step} className={`h-1 flex-grow max-w-[80px] rounded-full ${regStep >= step ? 'bg-violet-600' : 'bg-slate-800'}`}></div>)}
                            </div>
                            <form onSubmit={handlePartnerSubmit} className="space-y-8">
                               {regStep === 1 && (
                                  <div className="space-y-6 animate-in slide-in-from-right-2">
                                     <h3 className="text-xl font-black text-white italic">O Estabelecimento</h3>
                                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2"><label className="text-[9px] font-black text-slate-500 uppercase ml-4">Nome Fantasia</label><input required className="w-full h-14 bg-slate-800 border border-white/5 rounded-xl px-6 font-bold" placeholder="Ex: Barber Shop Premium" value={partnerForm.name} onChange={e => setPartnerForm({...partnerForm, name: e.target.value})} /></div>
                                        <div className="space-y-2"><label className="text-[9px] font-black text-slate-500 uppercase ml-4">Tipo de Negócio</label>
                                           <select className="w-full h-14 bg-slate-800 border border-white/5 rounded-xl px-6 font-bold outline-none" value={partnerForm.type} onChange={e => setPartnerForm({...partnerForm, type: e.target.value as any})}>
                                              <option value="Barbershop">Barbearia</option><option value="Salon">Salão de Beleza</option><option value="Spa">Spa & Bem-estar</option>
                                           </select>
                                        </div>
                                        <div className="space-y-2 md:col-span-2"><label className="text-[9px] font-black text-slate-500 uppercase ml-4">Endereço Completo</label><input required className="w-full h-14 bg-slate-800 border border-white/5 rounded-xl px-6 font-bold" placeholder="Av, Número, CEP, Cidade" value={partnerForm.address} onChange={e => setPartnerForm({...partnerForm, address: e.target.value})} /></div>
                                     </div>
                                     <button type="button" onClick={() => setRegStep(2)} className="w-full h-16 bg-white text-black font-black uppercase text-[10px] tracking-widest rounded-xl hover:bg-violet-600 hover:text-white transition-all">Próximo Passo</button>
                                  </div>
                               )}
                               {regStep === 2 && (
                                  <div className="space-y-6 animate-in slide-in-from-right-2">
                                     <h3 className="text-xl font-black text-white italic">Presença & Operação</h3>
                                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2"><label className="text-[9px] font-black text-slate-500 uppercase ml-4">Instagram</label><input className="w-full h-14 bg-slate-800 border border-white/5 rounded-xl px-6 font-bold" placeholder="@seu_negocio" value={partnerForm.instagram} onChange={e => setPartnerForm({...partnerForm, instagram: e.target.value})} /></div>
                                        <div className="space-y-2"><label className="text-[9px] font-black text-slate-500 uppercase ml-4">WhatsApp B2B</label><input required className="w-full h-14 bg-slate-800 border border-white/5 rounded-xl px-6 font-bold" placeholder="(11) 9...." value={partnerForm.phone} onChange={e => setPartnerForm({...partnerForm, phone: e.target.value})} /></div>
                                        <div className="space-y-2"><label className="text-[9px] font-black text-slate-500 uppercase ml-4">Preço Médio do Serviço (R$)</label><input type="number" className="w-full h-14 bg-slate-800 border border-white/5 rounded-xl px-6 font-bold" placeholder="80" value={partnerForm.averagePrice || ''} onChange={e => setPartnerForm({...partnerForm, averagePrice: Number(e.target.value)})} /></div>
                                     </div>
                                     <div className="flex gap-4">
                                        <button type="button" onClick={() => setRegStep(1)} className="flex-1 h-16 bg-slate-800 text-white font-black uppercase text-[10px] tracking-widest rounded-xl">Voltar</button>
                                        <button type="button" onClick={() => setRegStep(3)} className="flex-[2] h-16 bg-white text-black font-black uppercase text-[10px] tracking-widest rounded-xl">Revisar Dados</button>
                                     </div>
                                  </div>
                               )}
                               {regStep === 3 && (
                                  <div className="space-y-6 animate-in slide-in-from-right-2 text-center">
                                     <h3 className="text-xl font-black text-white italic">Confirmar Parceria B2B</h3>
                                     <div className="bg-slate-800/50 p-6 rounded-2xl border border-white/5 text-left space-y-3">
                                        <p className="flex justify-between text-xs font-bold border-b border-white/5 pb-2"><span className="text-slate-500">NEGÓCIO</span> <span>{partnerForm.name}</span></p>
                                        <p className="flex justify-between text-xs font-bold"><span className="text-slate-500">PREÇO ACORDADO</span> <span className="text-emerald-400">R$ {partnerForm.averagePrice}</span></p>
                                     </div>
                                     <button type="submit" disabled={isSubmittingPartner} className="w-full h-16 bg-violet-600 text-white font-black uppercase text-[10px] tracking-widest rounded-xl shadow-xl">
                                        {isSubmittingPartner ? 'Sincronizando...' : 'Ativar Agora'}
                                     </button>
                                  </div>
                               )}
                            </form>
                         </div>
                      )}
                   </div>
                </div>
             ) : (
                <PartnerDashboard />
             )}
          </div>
        )}
      </main>

      <nav className="md:hidden fixed bottom-6 left-6 right-6 h-16 glass rounded-2xl flex items-center justify-around px-4 z-50 border border-white/5 shadow-2xl">
        {[
          { id: 'explore', icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z', size: 'w-5 h-5' },
          { id: 'plans', icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138z', size: 'w-6 h-6' },
          { id: 'profile', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z', size: 'w-6 h-6' },
          { id: 'selector', icon: 'M4 4h16v16H4V4z', size: 'w-5 h-5' },
          { id: 'partner_b2b', icon: 'M13 10V3L4 14h7v7l9-11h-7z', size: 'w-7 h-7', label: 'B2B' }
        ].map(btn => (
          <button 
            key={btn.id}
            onClick={() => {
              if(btn.id === 'selector') setExperience(null);
              else if(btn.id === 'partner_b2b') { setUserRole('PARTNER'); setActiveTab('partner'); }
              else { setActiveTab(btn.id); setUserRole('USER'); }
            }}
            className={`flex flex-col items-center justify-center transition-all ${activeTab === btn.id || (btn.id === 'partner_b2b' && userRole === 'PARTNER') ? (isFem ? 'text-rose-400' : 'text-violet-400') : 'text-slate-500'}`}
          >
            <svg className={btn.size} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d={btn.icon}/></svg>
            {btn.label && <span className="text-[7px] font-black tracking-widest mt-0.5">{btn.label}</span>}
          </button>
        ))}
      </nav>

      {showCheckInModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl">
          <div className="bg-[#1E293B] rounded-[3rem] w-full max-w-sm p-10 border border-white/10 shadow-3xl text-center relative animate-in zoom-in-95 duration-300">
            <button onClick={() => setShowCheckInModal(null)} className="absolute top-8 right-8 text-slate-500"><svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg></button>
            <div className={`w-20 h-20 ${isFem ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-400'} rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl`}>
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            </div>
            <h3 className="text-3xl font-black italic text-white tracking-tighter mb-4">Acesso Liberado.</h3>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-10">Apresente este token no balcão</p>
            <div className="bg-white p-6 rounded-2xl mb-10">
               <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest block mb-2">Token CarePass</span>
               <span className="text-4xl font-black tracking-widest text-black">CP-24</span>
            </div>
            <button onClick={() => setShowCheckInModal(null)} className={`w-full h-16 ${isFem ? 'bg-rose-500' : 'bg-violet-600'} text-white font-black uppercase text-[10px] tracking-widest rounded-xl shadow-xl`}>Concluir Check-in</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
