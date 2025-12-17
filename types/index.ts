export type AgentStatus = 'pending' | 'researching' | 'synthesizing' | 'complete' | 'error';

export type AgentType = 'IQVIA' | 'CLINICAL' | 'PATENT' | 'WEB' | 'INTERNAL';

export interface AgentJob {
  id: string;
  molecule: string;
  status: AgentStatus;
  progress: number; // 0-100
  agents: Record<AgentType, AgentStatus>;
  data: FullDiscoveryResponse | null;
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

export interface InnovationOpportunitySummaryData {
  title: string;
  high_level_summary: {
    intent_type: string;
    molecule: string;
    therapy_area: string | null;
    geography: string | null;
  };
  market_insights: {
    description: string;
    market_size_usd_mn: number;
    cagr_percent: number;
    top_competitors: string[];
    competition_level: string;
  };
  clinical_trials: {
    summary: string;
    trials: {
      nct_id: string;
      phase: string;
      status: string;
    }[];
  };
  guideline_and_rwe_snippets: {
    query: string;
    guideline_snippets: string[];
    links: string[];
  };
  internal_insights: {
    internal_docs_considered: string[];
    key_takeaways: string[];
  };
  patent_landscape?: { // Optional as per requirement "If present"
    molecule: string;
    patents: {
      patent_id: string;
      status: string;
      expiry: string;
    }[];
    fto_flag: string;
  };
}

export interface WorkerResult {
  worker: string;
  data: any; // Using any for flexibility, or we can define specific types for each worker if needed
}

export interface FullDiscoveryResponse {
  intent_type: string;
  molecule: string;
  therapy_area: string | null;
  geography: string | null;
  worker_results: WorkerResult[];
  summary: InnovationOpportunitySummaryData;
}
