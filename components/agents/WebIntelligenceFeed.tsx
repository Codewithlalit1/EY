"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { NewsItem } from "@/types";
import { Globe, ExternalLink } from 'lucide-react';

interface WebIntelligenceFeedProps {
  data: NewsItem[];
  isLoading?: boolean;
}

export function WebIntelligenceFeed({ data, isLoading }: WebIntelligenceFeedProps) {
  if (isLoading) {
    return (
       <Card className="h-full animate-pulse bg-slate-50 border-emerald-100">
         <CardHeader>
           <div className="h-6 w-1/3 bg-slate-200 rounded"></div>
         </CardHeader>
         <CardContent>
           <div className="space-y-4">
              <div className="h-16 bg-slate-200 rounded"></div>
              <div className="h-16 bg-slate-200 rounded"></div>
           </div>
         </CardContent>
       </Card>
    );
  }

  return (
    <Card className="h-full border-emerald-100 shadow-md">
      <CardHeader>
        <div className="flex items-center gap-2">
            <div className="p-2 bg-emerald-100 rounded-lg text-emerald-700">
                <Globe className="w-5 h-5" />
            </div>
            <div>
               <CardTitle className="text-lg text-slate-900">Web Intelligence</CardTitle>
               <CardDescription>Scientific Literature & Market News</CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
             {data.map(item => (
                 <a 
                    key={item.id} 
                    href={item.url} 
                    className="block p-3 -mx-3 rounded-lg hover:bg-slate-50 transition-colors group"
                 >
                    <div className="flex justify-between items-start">
                        <h4 className="text-sm font-semibold text-slate-900 group-hover:text-emerald-700 transition-colors">{item.title}</h4>
                        <ExternalLink className="w-3 h-3 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="flex gap-2 text-xs text-slate-400 mt-1 mb-2">
                        <span className="font-medium text-slate-500">{item.source}</span>
                        <span>•</span>
                        <span>{item.date}</span>
                    </div>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {item.summary}
                    </p>
                 </a>
             ))}
        </div>
      </CardContent>
    </Card>
  );
}
