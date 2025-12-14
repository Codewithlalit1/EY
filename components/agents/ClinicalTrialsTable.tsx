"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/button";
import { Trial } from "@/types";
import { Activity, Search } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface ClinicalTrialsTableProps {
  data: Trial[];
  isLoading?: boolean;
}

export function ClinicalTrialsTable({ data, isLoading }: ClinicalTrialsTableProps) {
  const [term, setTerm] = useState("");

  const filtered = data.filter(t => t.title.toLowerCase().includes(term.toLowerCase()) || t.sponsor.toLowerCase().includes(term.toLowerCase()));

  if (isLoading) {
    return (
       <Card className="h-full animate-pulse bg-slate-50 border-orange-100">
          <CardHeader>
             <div className="h-6 w-1/3 bg-slate-200 rounded"></div>
          </CardHeader>
          <CardContent>
             <div className="space-y-2">
                <div className="h-10 bg-slate-200 rounded"></div>
                <div className="h-10 bg-slate-200 rounded"></div>
                <div className="h-10 bg-slate-200 rounded"></div>
             </div>
          </CardContent>
       </Card>
    );
  }

  return (
    <Card className="h-full border-orange-100 shadow-md flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
                <div className="p-2 bg-orange-100 rounded-lg text-orange-700">
                    <Activity className="w-5 h-5" />
                </div>
                <div>
                   <CardTitle className="text-lg text-slate-900">Clinical Landscape</CardTitle>
                   <CardDescription>Relevant Active & Completed Trials</CardDescription>
                </div>
            </div>
        </div>
        <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
            <Input 
                placeholder="Search by title or sponsor..." 
                className="pl-9 bg-slate-50 border-slate-200"
                value={term}
                onChange={(e) => setTerm(e.target.value)}
            />
        </div>
      </CardHeader>
      <CardContent className="flex-1 overflow-auto pt-0">
        <table className="w-full text-sm">
            <thead className="sticky top-0 bg-white z-10">
                <tr className="border-b border-slate-100">
                    <th className="py-2 text-left font-medium text-slate-500">ID</th>
                    <th className="py-2 text-left font-medium text-slate-500">Title / Sponsor</th>
                    <th className="py-2 text-left font-medium text-slate-500">Phase</th>
                    <th className="py-2 text-right font-medium text-slate-500">Status</th>
                </tr>
            </thead>
            <tbody>
                {filtered.map((trial) => (
                    <tr key={trial.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50">
                        <td className="py-3 pr-4 font-mono text-xs text-slate-500">{trial.id}</td>
                        <td className="py-3 pr-4">
                            <div className="font-medium text-slate-900 line-clamp-1" title={trial.title}>{trial.title}</div>
                            <div className="text-xs text-slate-500">{trial.sponsor}</div>
                        </td>
                        <td className="py-3 pr-4">
                            <Badge variant="secondary" className="bg-slate-100 text-slate-700 hover:bg-slate-200">{trial.phase}</Badge>
                        </td>
                        <td className="py-3 text-right">
                            <Badge 
                                variant={trial.status === 'Active' || trial.status === 'Recruiting' ? 'success' : 'secondary'}
                                className={trial.status === 'Terminated' ? 'bg-red-100 text-red-700' : ''}
                            >
                                {trial.status}
                            </Badge>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
      </CardContent>
    </Card>
  );
}
