"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { DiscoveryResult } from "@/types";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { TrendingUp, DollarSign } from 'lucide-react';

interface IqviaCardProps {
  data: DiscoveryResult['market'];
  isLoading?: boolean;
}

export function IqviaCard({ data, isLoading }: IqviaCardProps) {
  if (isLoading) {
    return (
      <Card className="h-full animate-pulse bg-slate-50">
        <CardHeader>
          <div className="h-6 w-1/3 bg-slate-200 rounded"></div>
        </CardHeader>
        <CardContent>
          <div className="h-40 bg-slate-200 rounded"></div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full border-blue-100 shadow-md">
      <CardHeader>
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-700">
                    <DollarSign className="w-5 h-5" />
                </div>
                <div>
                   <CardTitle className="text-lg text-slate-900">Market Intelligence (IQVIA)</CardTitle>
                   <CardDescription>Global Market Size & Growth Forecast</CardDescription>
                </div>
            </div>
            <div className="flex gap-4">
                 <div className="text-right">
                    <p className="text-xs text-slate-500 uppercase font-bold">Total Market</p>
                    <p className="text-2xl font-bold text-slate-900">{data.totalSize}</p>
                 </div>
                 <div className="text-right">
                    <p className="text-xs text-slate-500 uppercase font-bold">5-yr CAGR</p>
                    <p className="flex items-center justify-end text-xl font-bold text-green-600">
                        <TrendingUp className="w-4 h-4 mr-1" />
                        {data.cagr}
                    </p>
                 </div>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.forecast}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} tickFormatter={(value) => `$${value}B`} />
                    <Tooltip 
                        contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        itemStyle={{ color: '#0f172a', fontWeight: 'bold' }}
                        formatter={(value: number) => [`$${value}B`, 'Market Size']}
                    />
                    <Line type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={3} dot={{ r: 4, fill: '#2563eb', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                </LineChart>
            </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
