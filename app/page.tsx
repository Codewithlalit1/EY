"use client";

import { useAgentJob } from "@/hooks/useAgentJob";
import { HistoryDrawer } from "@/components/layout/HistoryDrawer";
import { AgentStatusTray } from "@/components/dashboard/AgentStatusTray";
import { CommandInput } from "@/components/dashboard/CommandInput";
import { IqviaCard } from "@/components/agents/IqviaCard";
import { ClinicalTrialsTable } from "@/components/agents/ClinicalTrialsTable";
import { PatentLandscape } from "@/components/agents/PatentLandscape";
import { WebIntelligenceFeed } from "@/components/agents/WebIntelligenceFeed";
import { SynthesisReport } from "@/components/dashboard/SynthesisReport";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const { job, startJob } = useAgentJob();

  const handleSearch = (prompt: string) => {
    startJob(prompt);
  };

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
                        {/* 1. Synthesis Section (Top) */}
                        {job.status === 'complete' && job.data?.synthesis && (
                             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                                 <SynthesisReport synthesis={job.data.synthesis} />
                             </motion.div>
                        )}

                        {/* 2. Agent Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {/* Market Intelligence */}
                             <div className="xl:col-span-2 h-[400px]">
                                <IqviaCard 
                                    data={job.data?.market || { totalSize: '', cagr: '', forecast: [] }} 
                                    isLoading={!job.data && job.status !== 'error'} 
                                />
                             </div>

                             {/* Web Intelligence */}
                             <div className="h-[400px]">
                                <WebIntelligenceFeed 
                                    data={job.data?.news || []} 
                                    isLoading={!job.data && job.status !== 'error'} 
                                />
                             </div>

                             {/* Clinical Trials */}
                             <div className="xl:col-span-2 h-[450px]">
                                <ClinicalTrialsTable 
                                    data={job.data?.trials || []} 
                                    isLoading={!job.data && job.status !== 'error'} 
                                />
                             </div>

                             {/* Patent Landscape */}
                             <div className="h-[450px]">
                                <PatentLandscape 
                                    data={job.data?.patents || []} 
                                    isLoading={!job.data && job.status !== 'error'} 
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
