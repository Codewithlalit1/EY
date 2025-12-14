"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input"; // Importing Textarea we made
import { Send, Sparkles } from 'lucide-react';

interface CommandInputProps {
  onSearch: (prompt: string) => void;
  isLoading: boolean;
}

export function CommandInput({ onSearch, isLoading }: CommandInputProps) {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = () => {
    if (!prompt.trim() || isLoading) return;
    onSearch(prompt);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSubmit();
    }
  };

  return (
    <div className="relative max-w-4xl mx-auto w-full">
         <div className="relative rounded-xl border border-slate-200 bg-white shadow-lg overflow-hidden focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all">
             <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Master Agent Command Center</span>
             </div>
             
             <div className="p-2">
                <Textarea 
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Describe your research goal (e.g., 'Find repurposing opportunities for Molecule X in respiratory therapy')..." 
                    className="min-h-[100px] border-0 focus-visible:ring-0 resize-none text-base p-4 placeholder:text-slate-300"
                    disabled={isLoading}
                />
             </div>

             <div className="p-3 flex justify-between items-center bg-white">
                <div className="text-xs text-slate-400 px-3">
                    Press <kbd className="font-sans px-1 py-0.5 bg-slate-100 rounded border border-slate-300">Enter</kbd> to submit
                </div>
                <Button 
                    onClick={handleSubmit} 
                    disabled={!prompt.trim() || isLoading}
                    className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-6"
                >
                    {isLoading ? 'Processing...' : (
                        <>
                            Start Research <Send className="w-4 h-4 ml-2" />
                        </>
                    )}
                </Button>
             </div>
         </div>
    </div>
  );
}
