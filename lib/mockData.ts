import { DiscoveryResult, MarketData, Trial, Patent, NewsItem, FullDiscoveryResponse } from '@/types';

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

export const FULL_MOCK_RESULT: any = {
    intent_type: "molecule_deep_dive",
    molecule: "water",
    therapy_area: null,
    geography: null,
    worker_results: [
        {
            worker: "IQVIAInsightsAgent",
            data: {
                description: "Market data for water in global.",
                market_size_usd_mn: 1234,
                cagr_percent: 6.5,
                top_competitors: [
                    "Company A",
                    "Company B",
                    "Company C"
                ],
                competition_level: "Medium"
            }
        },
        {
            worker: "ClinicalTrialsAgent",
            data: {
                summary: "Trials for molecule water.",
                trials: [
                    {
                        nct_id: "NCT00000001",
                        phase: "Phase 2",
                        status: "Recruiting"
                    },
                    {
                        nct_id: "NCT00000002",
                        phase: "Phase 3",
                        status: "Completed"
                    }
                ]
            }
        },
        {
            worker: "WebIntelligenceAgent",
            data: {
                query: "what is chemical formula for water",
                guideline_snippets: [
                    "Guideline: Consider X as first-line in moderate asthma.",
                    "Real-world evidence suggests unmet need in severe COPD."
                ],
                "links": [
                    "https://example.com/guideline1",
                    "https://example.com/publication2"
                ]
            }
        },
        {
            worker: "InternalKnowledgeAgent",
            data: {
                internal_docs_considered: [
                    "mins_q1.pdf",
                    "strategy_respiratory_2025.pdf"
                ],
                "key_takeaways: ": [
                    "Field teams report growing unmet need in pediatric chronic cough.",
                    "Previous attempts at new dosage form were halted due to IP concerns."
                ]
            }
        },
        {
            worker: "PatentLandscapeAgent",
            data: {
                molecule: "water",
                patents: [
                    {
                        patent_id: "US1234567",
                        status: "Active",
                        "expiry": "2030-05-01"
                    },
                    {
                        patent_id: "US7654321",
                        "status": "Expired",
                        "expiry": "2020-11-15"
                    }
                ],
                "fto_flag": "MEDIUM_RISK"
            }
        },
        {
            worker: "EXIMTrendsAgent",
            data: {
                molecule: "water",
                major_export_countries: [
                    "India",
                    "China"
                ],
                "major_import_countries: ": [
                    "US",
                    "Brazil"
                ],
                "import_dependency_flag": "HIGH"
            }
        },
        {
            worker: "ReportGeneratorAgent",
            data: {
                report_title: "Innovation Opportunity Summary",
                download_link: "https://res.cloudinary.com/df0nutgam/image/upload/v1765872725/pharma_reports/sfta8cneceqq2j0zlkkc.pdf"
            }
        }
    ],
    summary: {
        title: "Deep-dive for molecule: water",
        high_level_summary: {
            intent_type: "molecule_deep_dive",
            molecule: "water",
            therapy_area: null,
            geography: null
        },
        market_insights: {
            description: "Market data for water in global.",
            market_size_usd_mn: 1234,
            cagr_percent: 6.5,
            top_competitors: [
                "Company A",
                "Company B",
                "Company C"
            ],
            competition_level: "Medium"
        },
        clinical_trials: {
            summary: "Trials for molecule water.",
            trials: [
                {
                    nct_id: "NCT00000001",
                    "phase": "Phase 2",
                    "status": "Recruiting"
                },
                {
                    "nct_id": "NCT00000002",
                    "phase": "Phase 3",
                    "status": "Completed"
                }
            ]
        },
        guideline_and_rwe_snippets: {
            query: "what is chemical formula for water",
            guideline_snippets: [
                "Guideline: Consider X as first-line in moderate asthma.",
                "Real-world evidence suggests unmet need in severe COPD."
            ],
            links: [
                "https://example.com/guideline1",
                "https://example.com/publication2"
            ]
        },
        internal_insights: {
            internal_docs_considered: [
                "mins_q1.pdf",
                "strategy_respiratory_2025.pdf"
            ],
            key_takeaways: [
                "Field teams report growing unmet need in pediatric chronic cough.",
                "Previous attempts at new dosage form were halted due to IP concerns."
            ]
        },
        patent_landscape: {
            molecule: "water",
            patents: [
                {
                    "patent_id": "US1234567",
                    "status": "Active",
                    "expiry": "2030-05-01"
                },
                {
                    "patent_id": "US7654321",
                    "status": "Expired",
                    "expiry": "2020-11-15"
                }
            ],
            "fto_flag": "MEDIUM_RISK"
        }
    }
};
