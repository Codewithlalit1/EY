"use client";

import { useState, useCallback } from 'react';
import { AgentJob, AgentStatus, AgentType, FullDiscoveryResponse } from '@/types';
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

    const simulateAgentWorkflow = useCallback(async (prompt: string) => {
        // Use our internal proxy to avoid CORS
        const apiUrl = '/api/proxy';

        console.log('🔍 Attempting to fetch from:', apiUrl); // Debug log

        try {
            setJob(prev => prev ? { ...prev, status: 'researching', progress: 10 } : null);

            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    query: prompt,
                }),
            });

            console.log('📡 Response status:', response.status); // Debug log

            if (!response.ok) {
                const errorText = await response.text();
                console.error('❌ API Error Response:', errorText);
                throw new Error(`API error: ${response.status} - ${response.statusText}`);
            }

            const data: FullDiscoveryResponse = await response.json();
            console.log('✅ Data received:', data); // Debug log

            setJob(prev => prev ? { ...prev, status: 'synthesizing', progress: 80 } : null);
            await new Promise(resolve => setTimeout(resolve, 500));

            setJob(prev => {
                if (!prev) return null;
                return {
                    ...prev,
                    status: 'complete',
                    progress: 100,
                    data: data,
                    agents: Object.keys(prev.agents).reduce((acc, key) => ({
                        ...acc,
                        [key]: 'complete'
                    }), {} as Record<AgentType, AgentStatus>)
                };
            });

        } catch (error) {
            console.error("❌ Agent Job Failed:", error);
            // Provide more detailed error info
            if (error instanceof TypeError && error.message === 'Failed to fetch') {
                console.error('This is likely a CORS or network connectivity issue');
            }
            setJob(prev => prev ? { ...prev, status: 'error', progress: 0 } : null);
        }
    }, [setJob]); // ✅ Added setJob as dependency

    const startJob = useCallback((prompt: string) => {
        const newJob: AgentJob = {
            id: crypto.randomUUID(),
            molecule: prompt.substring(0, 20) + '...',
            status: 'researching',
            progress: 0,
            agents: { ...INITIAL_AGENTS },
            data: null,
            createdAt: new Date().toISOString(),
        };
        setJob(newJob);
        simulateAgentWorkflow(prompt);
    }, [simulateAgentWorkflow]); // ✅ Added simulateAgentWorkflow as dependency

    const runMockSimulation = useCallback(async () => {
        const sequence: AgentType[] = ['IQVIA', 'WEB', 'CLINICAL', 'PATENT', 'INTERNAL'];

        for (let i = 0; i < sequence.length; i++) {
            const agent = sequence[i];

            setJob(prev => {
                if (!prev) return null;
                return {
                    ...prev,
                    agents: { ...prev.agents, [agent]: 'researching' }
                };
            });

            await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 1000));

            setJob(prev => {
                if (!prev) return null;
                const progressStats = ((i + 1) / sequence.length) * 90;
                return {
                    ...prev,
                    progress: progressStats,
                    agents: { ...prev.agents, [agent]: 'complete' }
                };
            });
        }

        setJob(prev => prev ? { ...prev, status: 'synthesizing' } : null);
        await new Promise(resolve => setTimeout(resolve, 1500));

        setJob(prev => {
            if (!prev) return null;
            return {
                ...prev,
                status: 'complete',
                progress: 100,
                data: FULL_MOCK_RESULT
            };
        });
    }, [setJob]); // ✅ Added setJob as dependency

    return { job, startJob, runMockSimulation };
}