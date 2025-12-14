"use client";

import { useState, useCallback } from 'react';
import { AgentJob, AgentStatus, AgentType, DiscoveryResult } from '@/types';
import { FULL_MOCK_RESULT } from '@/lib/mockData';

const INITIAL_AGENTS: Record<AgentType, AgentStatus> = {
    IQVIA: 'pending',
    CLINICAL: 'pending',
    PATENT: 'pending',
    WEB: 'pending',
    INTERNAL: 'pending',
};

export function useAgentJob() {
    const [job, setJob] = useState<AgentJob | null>(null);

    const startJob = useCallback((prompt: string) => {
        // Reset/Init Job
        const newJob: AgentJob = {
            id: crypto.randomUUID(),
            molecule: prompt.substring(0, 20) + '...', // derived from prompt
            status: 'researching',
            progress: 0,
            agents: { ...INITIAL_AGENTS },
            data: null,
            createdAt: new Date().toISOString(),
        };
        setJob(newJob);

        // Simulate Agent Workflow
        simulateAgentWorkflow();
    }, []);

    const simulateAgentWorkflow = async () => {
        const sequence: AgentType[] = ['IQVIA', 'WEB', 'CLINICAL', 'PATENT', 'INTERNAL'];

        for (let i = 0; i < sequence.length; i++) {
            const agent = sequence[i];

            // Update Agent Status to Researching
            setJob(prev => {
                if (!prev) return null;
                return {
                    ...prev,
                    agents: { ...prev.agents, [agent]: 'researching' }
                };
            });

            // Wait a random time (1-2s)
            await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 1000));

            // Update Agent Status to Complete and Increment Progress
            setJob(prev => {
                if (!prev) return null;
                const progressStats = ((i + 1) / sequence.length) * 90; // up to 90%
                return {
                    ...prev,
                    progress: progressStats,
                    agents: { ...prev.agents, [agent]: 'complete' }
                };
            });
        }

        // Final Synthesis
        setJob(prev => prev ? { ...prev, status: 'synthesizing' } : null);
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Complete
        setJob(prev => {
            if (!prev) return null;
            return {
                ...prev,
                status: 'complete',
                progress: 100,
                data: FULL_MOCK_RESULT
            };
        });
    };

    return { job, startJob };
}
