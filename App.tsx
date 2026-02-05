
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Pipeline from './components/Pipeline';
import AIChat from './components/AIChat';
import LeadForm from './components/LeadForm';
import { Lead, LeadStatus } from './types';

// Dados Iniciais Localizados com campo de Origem
const MOCK_LEADS: Lead[] = [
  { id: '1', name: 'Ricardo Oliveira', email: 'ricardo@techfluxo.com.br', phone: '11 99888-7766', company: 'TechFluxo Soluções', value: 12000, status: LeadStatus.NEW, source: 'Site', createdAt: '2023-10-20T10:00:00Z' },
  { id: '2', name: 'Ana Souza', email: 'ana@globex.com.br', phone: '21 98877-6655', company: 'Globex Brasil', value: 45000, status: LeadStatus.QUALIFIED, source: 'Indicação', createdAt: '2023-10-21T14:30:00Z' },
  // Fixed: changed LeadStatus.CONTATADO to LeadStatus.CONTACTED
  { id: '3', name: 'Carlos Santos', email: 'c.santos@br-vendas.net', phone: '31 97766-5544', company: 'BR Vendas Group', value: 8500, status: LeadStatus.CONTACTED, source: 'Evento', createdAt: '2023-10-18T09:15:00Z' },
  // Fixed: changed LeadStatus.PROPOSTA to LeadStatus.PROPOSAL
  { id: '4', name: 'Juliana Lima', email: 'juliana@inovatech.com', phone: '11 96655-4433', company: 'InovaTech', value: 32000, status: LeadStatus.PROPOSAL, source: 'Rede Social', createdAt: '2023-10-22T16:45:00Z' },
  { id: '5', name: 'Marcos Silveira', email: 'm.silveira@apex.com.br', phone: '11 95544-3322', company: 'Apex Sistemas', value: 150000, status: LeadStatus.WON, source: 'Site', createdAt: '2023-10-15T11:20:00Z' },
];

const App: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem('nexus_leads');
    return saved ? JSON.parse(saved) : MOCK_LEADS;
  });
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('nexus_leads', JSON.stringify(leads));
  }, [leads]);

  const handleAddLead = (leadData: Omit<Lead, 'id'>) => {
    const newLead: Lead = {
      ...leadData,
      id: Math.random().toString(36).substr(2, 9),
    };
    setLeads([...leads, newLead]);
    setIsModalOpen(false);
  };

  const handleMoveLead = (leadId: string, newStatus: LeadStatus) => {
    setLeads(prev => prev.map(l => l.id === leadId ? { ...l, status: newStatus } : l));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard leads={leads} />;
      case 'pipeline':
        return <Pipeline leads={leads} onMoveLead={handleMoveLead} onAddLead={() => setIsModalOpen(true)} />;
      case 'chat':
        return <AIChat leads={leads} />;
      default:
        return <Dashboard leads={leads} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 overflow-auto relative">
        <div className="sticky top-0 z-20 h-16 bg-white/70 backdrop-blur-md border-b border-slate-200 px-8 flex items-center justify-between">
          <div className="relative w-96">
            <input 
              type="text" 
              placeholder="Buscar leads, empresas..." 
              className="w-full bg-slate-100/50 border border-slate-200 rounded-lg px-4 py-1.5 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            />
            <svg className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-slate-600 relative">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v1m6 0H9"/></svg>
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border border-white"></span>
            </button>
            <div className="w-px h-6 bg-slate-200"></div>
            <button className="flex items-center gap-2 hover:bg-slate-50 p-1 rounded-lg transition-colors">
              <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">A</div>
              <span className="text-sm font-medium text-slate-700">Admin Senior</span>
            </button>
          </div>
        </div>

        {renderContent()}

        {isModalOpen && (
          <LeadForm onClose={() => setIsModalOpen(false)} onSubmit={handleAddLead} />
        )}
      </main>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out forwards; }
        .animate-scaleIn { animation: scaleIn 0.2s ease-out forwards; }
      `}} />
    </div>
  );
};

export default App;
