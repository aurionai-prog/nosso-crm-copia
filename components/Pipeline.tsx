
import React from 'react';
import { Lead, LeadStatus } from '../types';
import { STATUS_CONFIG, Icons } from '../constants';

interface PipelineProps {
  leads: Lead[];
  onMoveLead: (leadId: string, newStatus: LeadStatus) => void;
  onAddLead: () => void;
}

const Pipeline: React.FC<PipelineProps> = ({ leads, onMoveLead, onAddLead }) => {
  const columns = Object.values(LeadStatus);

  const getLeadsByStatus = (status: LeadStatus) => leads.filter((l) => l.status === status);

  return (
    <div className="h-full flex flex-col animate-fadeIn">
      <div className="p-8 pb-4 flex justify-between items-center bg-slate-50/80 backdrop-blur-sm sticky top-0 z-10">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Funil de Vendas</h2>
          <p className="text-slate-500">Arraste e solte leads para atualizar o estágio do negócio.</p>
        </div>
        <button
          onClick={onAddLead}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-xl font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
        >
          <Icons.Plus /> Novo Lead
        </button>
      </div>

      <div className="flex-1 overflow-x-auto p-8 pt-0 scrollbar-hide">
        <div className="flex gap-6 h-full min-w-max pb-4">
          {columns.map((status) => {
            const statusLeads = getLeadsByStatus(status);
            const totalColumnValue = statusLeads.reduce((sum, l) => sum + l.value, 0);

            return (
              <div key={status} className="w-80 flex flex-col h-full group">
                <div className="mb-4 flex items-center justify-between px-2">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${STATUS_CONFIG[status as keyof typeof STATUS_CONFIG].color.split(' ')[0]}`}></span>
                    <h3 className="font-semibold text-slate-700 uppercase tracking-wider text-xs">
                      {STATUS_CONFIG[status as keyof typeof STATUS_CONFIG].label}
                    </h3>
                    <span className="bg-slate-200 text-slate-600 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      {statusLeads.length}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-slate-400">
                    R$ {totalColumnValue.toLocaleString('pt-BR')}
                  </span>
                </div>

                <div className="flex-1 bg-slate-100/50 rounded-2xl p-3 border-2 border-dashed border-transparent group-hover:border-indigo-100 transition-colors overflow-y-auto scrollbar-hide space-y-3 min-h-[500px]">
                  {statusLeads.length === 0 && (
                    <div className="h-24 flex items-center justify-center text-slate-400 text-sm italic">
                      Coluna vazia
                    </div>
                  )}
                  {statusLeads.map((lead) => (
                    <div
                      key={lead.id}
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData('leadId', lead.id);
                      }}
                      onDragOver={(e) => e.preventDefault()}
                      className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm cursor-grab active:cursor-grabbing hover:shadow-md hover:border-indigo-300 transition-all group/card"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <p className="font-bold text-slate-900 group-hover/card:text-indigo-600 transition-colors">
                          {lead.name}
                        </p>
                        <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded uppercase font-bold tracking-tighter">
                          {lead.source}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mb-3 truncate">{lead.company}</p>
                      
                      <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-50">
                        <span className="text-sm font-bold text-indigo-600">
                          R$ {lead.value.toLocaleString('pt-BR')}
                        </span>
                        <div className="flex -space-x-1.5">
                          <img src={`https://picsum.photos/seed/${lead.id}/20/20`} className="w-5 h-5 rounded-full border border-white" alt="avatar" />
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  <div
                    className="h-12 border-2 border-dashed border-transparent hover:border-indigo-200 rounded-xl transition-all flex items-center justify-center text-slate-300 hover:text-indigo-400"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const draggedId = e.dataTransfer.getData('leadId');
                      onMoveLead(draggedId, status as LeadStatus);
                    }}
                  >
                    <span className="text-xs font-medium">Solte para mover</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Pipeline;
