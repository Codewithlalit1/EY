"use client";

import { AgentJob } from "@/types";
import { CheckCircle2, CircleDashed, Loader2, BrainCircuit } from 'lucide-react';
import { cn } from "@/lib/utils";

interface AgentStatusTrayProps {
  job: AgentJob | null;
}

export function AgentStatusTray({ job }: AgentStatusTrayProps) {
  const agents = job?.agents;

  const getIcon = (status: string) => {
    switch(status) {
        case 'complete': return <CheckCircle2 className="w-5 h-5 text-green-500" />;
        case 'researching': return <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />;
        case 'synthesizing': return <BrainCircuit className="w-5 h-5 text-purple-500 animate-pulse" />;
        default: return <CircleDashed className="w-5 h-5 text-slate-300" />;
    }
  };

  const getLabel = (status: string) => {
    switch(status) {
        case 'complete': return 'Complete';
        case 'researching': return 'Researching...';
        case 'synthesizing': return 'Synthesizing...';
        default: return 'Pending';
    }
  };

  const agentList = [
      { id: 'IQVIA', name: 'IQVIA Market Agent' },
      { id: 'WEB', name: 'Web Intelligence' },
      { id: 'CLINICAL', name: 'Clinical Trials Agent' },
      { id: 'PATENT', name: 'Patent Agent' },
      { id: 'INTERNAL', name: 'Internal Data Agent' },
  ];

  return (
    <div className="w-[300px] bg-slate-50 border-r border-slate-200 h-full flex flex-col">
        <div className="p-6 border-b border-slate-200">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-1">Agent Swarm Status</h2>
            <p className="text-xs text-slate-500">
                {job ? `Job ID: ${job.id.substring(0,8)}` : 'System Idle'}
            </p>
        </div>
        
        <div className="flex-1 p-4 space-y-4 overflow-y-auto">
             {agentList.map((agent) => {
                 const status = agents ? agents[agent.id as keyof typeof agents] : 'pending';
                 const isActive = status === 'researching' || status === 'synthesizing';
                 
                 return (
                     <div 
                        key={agent.id} 
                        className={cn(
                            "flex items-center gap-3 p-3 rounded-lg border transition-all",
                            isActive ? "bg-white border-blue-200 shadow-sm" : "border-transparent opacity-70"
                        )}
                     >
                        <div>{getIcon(status)}</div>
                        <div>
                            <p className={cn("text-sm font-medium", isActive ? "text-slate-900" : "text-slate-600")}>{agent.name}</p>
                            <p className="text-xs text-slate-400">{getLabel(status)}</p>
                        </div>
                     </div>
                 );
             })}
             
             {/* Synthesis Step */}
             <div className={cn(
                 "flex items-center gap-3 p-3 rounded-lg border transition-all mt-6",
                 job?.status === 'synthesizing' || job?.status === 'complete' ? "bg-purple-50 border-purple-200 shadow-sm" : "border-transparent opacity-50"
             )}>
                 <div>
                    {job?.status === 'complete' ? <CheckCircle2 className="w-5 h-5 text-purple-600" /> : 
                     job?.status === 'synthesizing' ? <BrainCircuit className="w-5 h-5 text-purple-600 animate-pulse" /> : 
                     <CircleDashed className="w-5 h-5 text-slate-300" />}
                 </div>
                 <div>
                     <p className="text-sm font-medium text-slate-900">Master Agent</p>
                     <p className="text-xs text-slate-400">Final Synthesis</p>
                 </div>
             </div>
        </div>

        {/* Progress Bar */}
        {job && job.status !== 'complete' && job.status !== 'error' && (
             <div className="p-6 border-t border-slate-200 bg-white">
                 <div className="flex justify-between text-xs text-slate-500 mb-2">
                     <span>Progress</span>
                     <span>{Math.round(job.progress)}%</span>
                 </div>
                 <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                     <div 
                        className="h-full bg-slate-900 transition-all duration-500 ease-out" 
                        style={{ width: `${job.progress}%` }}
                     ></div>
                 </div>
             </div>
        )}
    </div>
  );
}
