
export enum LeadStatus {
  NEW = 'NOVO',
  CONTACTED = 'CONTATADO',
  QUALIFIED = 'QUALIFICADO',
  PROPOSAL = 'PROPOSTA',
  WON = 'GANHO',
  LOST = 'PERDIDO'
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  value: number;
  status: LeadStatus;
  source: string;
  createdAt: string;
  lastContacted?: string;
}

export interface DashboardStats {
  totalLeads: number;
  totalValue: number;
  conversionRate: number;
  activeDeals: number;
}
