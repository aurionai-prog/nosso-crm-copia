
import React from 'react';
import { Icons } from '../constants';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Icons.Dashboard },
    { id: 'pipeline', label: 'Funil de Vendas', icon: Icons.Pipeline },
    { id: 'chat', label: 'Assistente IA', icon: Icons.Chat },
  ];

  return (
    <div className="w-64 bg-white border-r border-slate-200 flex flex-col h-full shrink-0">
      <div className="p-6 border-b border-slate-200">
        <h1 className="text-xl font-bold text-indigo-600 flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">N</div>
          NexusCRM
        </h1>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all ${
              activeTab === item.id
                ? 'bg-indigo-50 text-indigo-700 font-medium'
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <item.icon />
            {item.label}
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-slate-100">
        <div className="flex items-center gap-3 px-2">
          <img src="https://picsum.photos/40/40" className="w-9 h-9 rounded-full ring-2 ring-indigo-50" alt="Usuário" />
          <div className="overflow-hidden">
            <p className="text-sm font-semibold text-slate-900 truncate">Admin Senior</p>
            <p className="text-xs text-slate-500 truncate">admin@nexuscrm.ai</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
