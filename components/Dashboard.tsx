
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Lead } from '../types';

interface DashboardProps {
  leads: Lead[];
}

const Dashboard: React.FC<DashboardProps> = ({ leads }) => {
  const totalValue = leads.reduce((sum, l) => sum + l.value, 0);
  
  const statusData = [
    { name: 'Novos', count: leads.filter(l => l.status === 'NOVO').length },
    { name: 'Contato', count: leads.filter(l => l.status === 'CONTATADO').length },
    { name: 'Qualificados', count: leads.filter(l => l.status === 'QUALIFICADO').length },
    { name: 'Proposta', count: leads.filter(l => l.status === 'PROPOSTA').length },
    { name: 'Ganhos', count: leads.filter(l => l.status === 'GANHO').length },
  ];

  return (
    <div className="p-8 space-y-8 animate-fadeIn">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Visão Geral</h2>
          <p className="text-slate-500">Acompanhamento em tempo real do seu desempenho de vendas.</p>
        </div>
        <div className="flex gap-2 text-sm">
          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium">Sistema Online</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total de Leads" value={leads.length} change="+12%" />
        <StatCard title="Valor do Funil" value={`R$ ${totalValue.toLocaleString('pt-BR')}`} change="+5.4%" />
        <StatCard title="Negócios Ganhos" value={leads.filter(l => l.status === 'GANHO').length} change="+2" />
        <StatCard title="Taxa de Conversão" value={`${((leads.filter(l => l.status === 'GANHO').length / (leads.length || 1)) * 100).toFixed(1)}%`} change="-1.2%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold mb-6">Pipeline por Status</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  labelStyle={{ fontWeight: 'bold' }}
                />
                <Bar dataKey="count" fill="#4f46e5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Atividade Recente</h3>
          <div className="space-y-4">
            {leads.slice(-5).reverse().map((lead) => (
              <div key={lead.id} className="flex items-center gap-4 p-3 hover:bg-slate-50 rounded-xl transition-colors">
                <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold uppercase text-xs">
                  {lead.name.substring(0, 2)}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-900">{lead.name}</p>
                  <p className="text-xs text-slate-500">{lead.company} • {lead.source} • {new Date(lead.createdAt).toLocaleDateString('pt-BR')}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-900">R$ {lead.value.toLocaleString('pt-BR')}</p>
                  <p className="text-[10px] font-bold text-indigo-600 px-2 py-0.5 bg-indigo-50 rounded-full uppercase">{lead.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, change }: { title: string; value: string | number; change: string }) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm transition-transform hover:-translate-y-1">
    <p className="text-sm text-slate-500 mb-1">{title}</p>
    <div className="flex items-baseline gap-2">
      <h4 className="text-2xl font-bold text-slate-900">{value}</h4>
      <span className={`text-xs font-medium ${change.startsWith('+') ? 'text-green-600' : 'text-rose-600'}`}>
        {change}
      </span>
    </div>
  </div>
);

export default Dashboard;
