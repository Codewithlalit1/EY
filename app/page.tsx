"use client";

import { useAgentJob } from "@/hooks/useAgentJob";
import { HistoryDrawer } from "@/components/layout/HistoryDrawer";
import { AgentStatusTray } from "@/components/dashboard/AgentStatusTray";
import { CommandInput } from "@/components/dashboard/CommandInput";
import { IqviaCard } from "@/components/agents/IqviaCard";
import { ClinicalTrialsTable } from "@/components/agents/ClinicalTrialsTable";
import { PatentLandscape } from "@/components/agents/PatentLandscape";
import { WebIntelligenceFeed } from "@/components/agents/WebIntelligenceFeed";
import { InnovationOpportunitySummary } from "@/components/dashboard/InnovationOpportunitySummary";
import { motion, AnimatePresence } from "framer-motion";
import { FullDiscoveryResponse, MarketData, Trial, Patent, NewsItem } from '@/types';

// Helper to safely extract worker data or return default
const getWorkerData = (data: FullDiscoveryResponse | null | undefined, workerName: string) => {
  return data?.worker_results?.find(w => w.worker === workerName)?.data || null;
};

export default function Home() {
  const { job, startJob } = useAgentJob();

  const handleSearch = (prompt: string) => {
    startJob(prompt);
  };

  // Map data for cards
  const marketResult = getWorkerData(job?.data, 'IQVIAInsightsAgent');
  const marketData = {
    totalSize: marketResult?.market_size_usd_mn ? `$${marketResult.market_size_usd_mn}M` : '',
    cagr: marketResult?.cagr_percent ? `${marketResult.cagr_percent}%` : '',
    // Mock forecast if missing, or use what's available
    forecast: [
        { year: '2024', value: 4.5 },
        { year: '2025', value: 5.2 },
        { year: '2026', value: 6.1 },
        { year: '2027', value: 7.3 },
        { year: '2028', value: 8.8 },
    ] as MarketData[] 
  };

  const webResult = getWorkerData(job?.data, 'WebIntelligenceAgent');
  const newsData: NewsItem[] = webResult?.guideline_snippets?.map((snippet: string, i: number) => ({
      id: `snip-${i}`,
      title: 'Guideline / RWE Snippet',
      source: 'Web Intelligence',
      date: new Date().toISOString().split('T')[0],
      url: webResult?.links?.[i] || '#',
      summary: snippet
  })) || [];

  const trialsResult = getWorkerData(job?.data, 'ClinicalTrialsAgent');
  const trialsData: Trial[] = trialsResult?.trials?.map((t: any) => ({
      id: t.nct_id,
      title: `Trial ${t.nct_id}`, // Missing title in summary JSON, generic fallback
      phase: t.phase,
      status: t.status,
      sponsor: 'Unknown' // Missing sponsor
  })) || [];

  const patentResult = getWorkerData(job?.data, 'PatentLandscapeAgent');
  const patentData: Patent[] = patentResult?.patents?.map((p: any) => ({
      id: p.patent_id,
      assignee: 'Unknown', // Missing
      expiry: p.expiry,
      embedding: [], 
      claim: p.status
  })) || [];

  const reportResult = getWorkerData(job?.data, 'ReportGeneratorAgent');
  const downloadLink = reportResult?.download_link;

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden font-sans">
      {/* Left Sidebar: History */}
      <HistoryDrawer />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Header / Command Area */}
        <div className="bg-white border-b border-slate-200 p-6 z-10">
             <CommandInput onSearch={handleSearch} isLoading={job?.status === 'researching' || job?.status === 'synthesizing'} />
        </div>

        {/* Scrollable Canvas */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <AnimatePresence>
                {job && (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-6 max-w-7xl mx-auto pb-20"
                    >
                        {/* 1. Synthesis Section (Top) - NOW Innovation Summary */}
                        {job.status === 'complete' && job.data?.summary && (
                             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                                 <InnovationOpportunitySummary 
                                    data={job.data.summary} 
                                    downloadLink={downloadLink}
                                 />
                             </motion.div>
                        )}

                        {/* 2. Agent Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {/* Market Intelligence */}
                             <div className="xl:col-span-2 h-[400px]">
                                <IqviaCard 
                                    data={marketData} 
                                    isLoading={!marketResult && job.status !== 'error'} 
                                />
                             </div>

                             {/* Web Intelligence */}
                             <div className="h-[400px]">
                                <WebIntelligenceFeed 
                                    data={newsData} 
                                    isLoading={!webResult && job.status !== 'error'} 
                                />
                             </div>

                             {/* Clinical Trials */}
                             <div className="xl:col-span-2 h-[450px]">
                                <ClinicalTrialsTable 
                                    data={trialsData} 
                                    isLoading={!trialsResult && job.status !== 'error'} 
                                />
                             </div>

                             {/* Patent Landscape */}
                             <div className="h-[450px]">
                                <PatentLandscape 
                                    data={patentData} 
                                    isLoading={!patentResult && job.status !== 'error'} 
                                />
                             </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
            
            {!job && (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 opacity-50 pb-20">
                    <p>Enter a research prompt to begin agent swarm discovery.</p>
                </div>
            )}
        </div>
      </main>

      {/* Right Sidebar: Agent Status */}
      <AgentStatusTray job={job} />
    </div>
  );
}
