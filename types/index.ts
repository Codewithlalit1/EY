export type AgentStatus = 'pending' | 'researching' | 'synthesizing' | 'complete' | 'error';

export type AgentType = 'IQVIA' | 'CLINICAL' | 'PATENT' | 'WEB' | 'INTERNAL';

export interface AgentJob {
  id: string;
  molecule: string;
  status: AgentStatus;
  progress: number; // 0-100
  agents: Record<AgentType, AgentStatus>;
  data: DiscoveryResult | null;
  createdAt: string;
}

export interface MarketData {
  year: string;
  value: number;
}

export interface Trial {
  id: string;
  title: string;
  phase: string;
  status: string;
  sponsor: string;
}

export interface Patent {
  id: string;
  assignee: string;
  expiry: string;
  embedding: number[]; // Simulation for heatmap
  claim: string;
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  date: string;
  url: string;
  summary: string;
}

export interface DiscoveryResult {
  market: {
    totalSize: string;
    cagr: string;
    forecast: MarketData[];
  };
  trials: Trial[];
  patents: Patent[];
  news: NewsItem[];
  synthesis: string;
}
