"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Patent } from "@/types";
import { ShieldCheck, CalendarClock } from 'lucide-react';

interface PatentLandscapeProps {
  data: Patent[];
  isLoading?: boolean;
}

export function PatentLandscape({ data, isLoading }: PatentLandscapeProps) {
  if (isLoading) {
      return (
        <Card className="h-full animate-pulse bg-slate-50 border-indigo-100">
           <CardHeader>
              <div className="h-6 w-1/3 bg-slate-200 rounded"></div>
           </CardHeader>
           <CardContent>
              <div className="grid grid-cols-3 gap-2 mb-4">
                 <div className="h-20 bg-slate-200 rounded"></div>
                 <div className="h-20 bg-slate-200 rounded"></div>
                 <div className="h-20 bg-slate-200 rounded"></div>
              </div>
           </CardContent>
        </Card>
      );
  }

  return (
    <Card className="h-full border-indigo-100 shadow-md">
      <CardHeader>
        <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-100 rounded-lg text-indigo-700">
                <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
               <CardTitle className="text-lg text-slate-900">IP Landscape</CardTitle>
               <CardDescription>Patent Expiry & White Space Analysis</CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Heatmap Visual Simulation */}
        <div className="mb-6">
            <p className="text-xs font-semibold text-slate-500 mb-2 uppercase">Semantic Similarity Heatmap</p>
            <div className="grid grid-cols-6 gap-1 h-24 w-full">
                {Array.from({ length: 24 }).map((_, i) => (
                    <div 
                        key={i} 
                        className="rounded-sm"
                        style={{ 
                            backgroundColor: `rgba(99, 102, 241, ${Math.random() * 0.8 + 0.1})`,
                            opacity: Math.random() > 0.8 ? 0.3 : 1 
                        }}
                    ></div>
                ))}
            </div>
        </div>
        
        <div className="space-y-3">
             {data.map(patent => (
                 <div key={patent.id} className="p-3 rounded-md bg-slate-50 border border-slate-100 hover:border-indigo-200 transition-colors">
                    <div className="flex justify-between items-start mb-1">
                        <span className="font-mono text-xs text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded">{patent.id}</span>
                        <div className="flex items-center text-xs text-amber-600 font-medium">
                            <CalendarClock className="w-3 h-3 mr-1" />
                            Exp: {patent.expiry}
                        </div>
                    </div>
                    <p className="text-sm font-medium text-slate-900 mb-1">{patent.assignee}</p>
                    <p className="text-xs text-slate-500 line-clamp-2">{patent.claim}</p>
                 </div>
             ))}
        </div>
      </CardContent>
    </Card>
  );
}
