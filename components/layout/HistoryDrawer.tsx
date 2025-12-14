"use client";

import { History, Search, ChevronRight } from 'lucide-react';
import { cn } from "@/lib/utils";

export function HistoryDrawer() {
  const history = [
    { id: 'job-8921', molecule: 'Molecule X', date: '2 mins ago', status: 'Active' },
    { id: 'job-1234', molecule: 'Compound Y-22', date: '2 days ago', status: 'Complete' },
    { id: 'job-5678', molecule: 'Bio-Similar Z', date: '1 week ago', status: 'Complete' },
  ];

  return (
    <div className="w-[260px] bg-slate-900 text-slate-300 flex flex-col h-full border-r border-slate-800">
        <div className="p-6">
            <div className="flex items-center gap-2 mb-8 text-white">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold">P</div>
                <span className="font-bold tracking-tight">PharmaAI</span>
            </div>

            <button className="w-full bg-slate-800 hover:bg-slate-700 text-white rounded-lg p-3 flex items-center gap-2 transition-colors mb-6 text-sm font-medium">
                <Search className="w-4 h-4" />
                New Discovery
            </button>
            
            <div className="space-y-1">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-2">Past Research</p>
                {history.map(item => (
                    <div key={item.id} className="group flex items-center justify-between p-2 hover:bg-slate-800 rounded-md cursor-pointer transition-colors">
                        <div>
                            <p className="text-sm font-medium text-slate-200 group-hover:text-white">{item.molecule}</p>
                            <p className="text-xs text-slate-500">{item.date}</p>
                        </div>
                        <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-slate-500" />
                    </div>
                ))}
            </div>
        </div>

        <div className="mt-auto p-6 border-t border-slate-800">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-white">JS</div>
                <div>
                    <p className="text-sm font-medium text-white">Jane Scientist</p>
                    <p className="text-xs text-slate-500">Lead Researcher</p>
                </div>
            </div>
        </div>
    </div>
  );
}
