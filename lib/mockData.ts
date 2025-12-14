import { DiscoveryResult, MarketData, Trial, Patent, NewsItem } from '@/types';

export const MOCK_MARKET_DATA: MarketData[] = [
    { year: '2024', value: 4.5 },
    { year: '2025', value: 5.2 },
    { year: '2026', value: 6.1 },
    { year: '2027', value: 7.3 },
    { year: '2028', value: 8.8 },
];

export const MOCK_TRIALS: Trial[] = [
    { id: 'NCT01234567', title: 'Safety Study of Molecule X in Asthma', phase: 'Phase 1', status: 'Completed', sponsor: 'PharmaHuge Corp' },
    { id: 'NCT07654321', title: 'Efficacy in COPD Patients', phase: 'Phase 2', status: 'Recruiting', sponsor: 'BioTech Inc' },
    { id: 'NCT09876543', title: 'Long-term Safety Profile', phase: 'Phase 3', status: 'Active', sponsor: 'PharmaHuge Corp' },
    { id: 'NCT01122334', title: 'Pediatric Formulation Study', phase: 'Phase 2', status: 'Terminated', sponsor: 'GenericLab' },
];

// Mocking data for a heatmap (just abstract values for visualization)
export const MOCK_PATENTS: Patent[] = [
    { id: 'US-9876543-B2', assignee: 'Major Pharma', expiry: '2028-10-15', embedding: [0.8, 0.2, 0.5], claim: 'Method of treatment for respiratory...' },
    { id: 'EP-1234567-A1', assignee: 'University Research', expiry: '2030-05-20', embedding: [0.3, 0.9, 0.1], claim: 'Novel crystalline form...' },
    { id: 'WO-20230001-A1', assignee: 'BioStart', expiry: '2042-01-01', embedding: [0.6, 0.6, 0.6], claim: 'Combination therapy with...' },
];

export const MOCK_NEWS: NewsItem[] = [
    { id: '1', title: 'FDA Approves New Respiratory Drug Class', source: 'HealthNews', date: '2024-12-10', url: '#', summary: 'The FDA has greenlit a new class of anti-inflammatories...' },
    { id: '2', title: 'Competitor Y Fails Phase 3 Trial', source: 'BioWorld', date: '2024-11-28', url: '#', summary: 'Major setback for Competitor Y leaves opening in market...' },
    { id: '3', title: 'Emerging Trends in Pulmonary Medicine', source: 'ScienceDaily', date: '2024-12-12', url: '#', summary: 'Researchers discuss the shift towards personalized medicine...' },
];

export const MOCK_SYNTHESIS = `
## Executive Summary

Molecule X presents a significant repurposing opportunity in respiratory therapy, specifically for severe asthma phenotypes resistant to current standard of care.

### Key Findings

*   **Market Opportunity**: The global market for this indication is projected to grow at a CAGR of 12.5%, reaching $8.8B by 2028.
*   **Clinical Landscape**: Competitor activity is high, but recent failures in Phase 3 for Mechanism Y create a strategic opening.
*   **IP Status**: Key foundational patents expire in 2028, allowing for a timely generic entry or 505(b)(2) pathway if reformulated.

### Recommendations

1.  **Proceed to Pre-clinical Validation**: Focus on safety profile in combination with ICS.
2.  **Monitor Competitor Z**: Their Phase 2 results due in Q1 2025 will be critical.
`;

export const FULL_MOCK_RESULT: DiscoveryResult = {
    market: {
        totalSize: '$4.5B',
        cagr: '12.5%',
        forecast: MOCK_MARKET_DATA,
    },
    trials: MOCK_TRIALS,
    patents: MOCK_PATENTS,
    news: MOCK_NEWS,
    synthesis: MOCK_SYNTHESIS,
};
