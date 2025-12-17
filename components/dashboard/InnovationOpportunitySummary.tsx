import React from 'react';
import { InnovationOpportunitySummaryData } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Building2, TrendingUp, FlaskConical, FileText, Scale, ShieldCheck, AlertCircle, Download } from 'lucide-react';

interface InnovationOpportunitySummaryProps {
  data: InnovationOpportunitySummaryData;
  downloadLink?: string;
}

const SectionHeader = ({ icon: Icon, title }: { icon: any; title: string }) => (
  <div className="flex items-center gap-2 mb-3 text-primary">
    <Icon className="h-5 w-5" />
    <h3 className="font-semibold text-lg">{title}</h3>
  </div>
);

const KeyValueRow = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="grid grid-cols-[140px_1fr] gap-4 py-1 text-sm">
    <span className="text-muted-foreground font-medium">{label}:</span>
    <span className="text-foreground">{value || 'None'}</span>
  </div>
);

export const InnovationOpportunitySummary: React.FC<InnovationOpportunitySummaryProps> = ({ data, downloadLink }) => {
  if (!data) return null;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 p-6 bg-background">
      {/* 1. Header Section */}
      <div className="bg-card border rounded-lg p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <h1 className="text-2xl font-bold text-foreground">{data.title}</h1>
          {downloadLink && (
            <Button asChild>
              <a href={downloadLink} target="_blank" rel="noopener noreferrer" className="gap-2">
                <Download className="h-4 w-4" />
                Download Report
              </a>
            </Button>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
          <KeyValueRow label="Intent Type" value={data.high_level_summary.intent_type} />
          <KeyValueRow label="Molecule" value={data.high_level_summary.molecule} />
          <KeyValueRow label="Therapy Area" value={data.high_level_summary.therapy_area} />
          <KeyValueRow label="Geography" value={data.high_level_summary.geography} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 2. Market Insights Section */}
        <Card className="h-full">
          <CardHeader>
            <SectionHeader icon={TrendingUp} title="Market Insights" />
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">{data.market_insights.description}</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-muted/50 p-3 rounded-md">
                <div className="text-xs text-muted-foreground">Market Size</div>
                <div className="text-lg font-bold">${data.market_insights.market_size_usd_mn}M</div>
              </div>
              <div className="bg-muted/50 p-3 rounded-md">
                <div className="text-xs text-muted-foreground">CAGR</div>
                <div className="text-lg font-bold">{data.market_insights.cagr_percent}%</div>
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground mb-1">Top Competitors</div>
              <div className="flex flex-wrap gap-2">
                {data.market_insights.top_competitors.map((comp, i) => (
                  <Badge key={i} variant="secondary">{comp}</Badge>
                ))}
              </div>
            </div>
            <KeyValueRow 
              label="Competition Level" 
              value={<Badge variant="outline">{data.market_insights.competition_level}</Badge>} 
            />
          </CardContent>
        </Card>

        {/* 3. Clinical Trials Section */}
        <Card className="h-full">
          <CardHeader>
            <SectionHeader icon={FlaskConical} title="Clinical Trials" />
          </CardHeader>
          <CardContent>
             <p className="text-sm text-muted-foreground mb-4">{data.clinical_trials.summary}</p>
             <div className="space-y-3">
               {data.clinical_trials.trials.map((trial) => (
                 <div key={trial.nct_id} className="flex items-center justify-between border-b pb-2 last:border-0 last:pb-0">
                    <div className="flex flex-col">
                      <span className="font-mono text-xs text-primary">{trial.nct_id}</span>
                      <span className="text-sm font-medium">{trial.phase}</span>
                    </div>
                    <Badge variant={trial.status === 'Recruiting' ? 'default' : 'secondary'}>
                      {trial.status}
                    </Badge>
                 </div>
               ))}
             </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 4. Internal Insights Section */}
        <Card className="h-full">
          <CardHeader>
             <SectionHeader icon={FileText} title="Internal Insights" />
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {data.internal_insights.key_takeaways.map((takeaway, i) => (
                <li key={i} className="flex gap-2 text-sm">
                  <span className="text-primary mt-1">•</span>
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
             <div className="mt-4 pt-4 border-t">
              <span className="text-xs text-muted-foreground block mb-2">Documents Considered:</span>
              <div className="flex flex-wrap gap-2">
                 {data.internal_insights.internal_docs_considered.map((doc, i) => (
                   <div key={i} className="flex items-center gap-1 text-xs bg-muted px-2 py-1 rounded">
                     <FileText className="h-3 w-3" />
                     {doc}
                   </div>
                 ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 5. Guidelines / RWE Section */}
        <Card className="h-full">
          <CardHeader>
            <SectionHeader icon={Scale} title="Guidelines & RWE" />
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {data.guideline_and_rwe_snippets.guideline_snippets.map((snippet, i) => (
                <div key={i} className="bg-muted/30 p-3 rounded-md text-sm italic border-l-2 border-primary">
                  "{snippet}"
                </div>
              ))}
            </div>
             <div className="mt-4 pt-4 border-t space-y-1">
              {data.guideline_and_rwe_snippets.links.map((link, i) => (
                <a key={i} href={link} target="_blank" rel="noopener noreferrer" className="block text-xs text-blue-500 hover:underline truncate">
                  {link}
                </a>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 6. Patent Landscape Section (Optional) */}
      {data.patent_landscape && (
        <Card>
          <CardHeader>
            <SectionHeader icon={ShieldCheck} title="Patent Landscape" />
          </CardHeader>
          <CardContent>
             <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium">FTO Assessment</span>
                 <Badge variant={data.patent_landscape.fto_flag.includes('HIGH') ? 'destructive' : 'default'} className="uppercase">
                  {data.patent_landscape.fto_flag.replace('_', ' ')}
                </Badge>
             </div>
             
             <div className="border rounded-md overflow-hidden">
                <table className="w-full text-sm text-left">
                  <thead className="bg-muted text-muted-foreground uppercase text-xs">
                    <tr>
                      <th className="px-4 py-2">Patent ID</th>
                      <th className="px-4 py-2">Status</th>
                      <th className="px-4 py-2">Expiry</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {data.patent_landscape.patents.map((patent) => (
                      <tr key={patent.patent_id} className="bg-card">
                        <td className="px-4 py-2 font-mono">{patent.patent_id}</td>
                        <td className="px-4 py-2">
                           <Badge variant="outline" className="text-xs font-normal">
                            {patent.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-2 text-muted-foreground">{patent.expiry}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
