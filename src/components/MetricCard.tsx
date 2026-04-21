/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TrendingUp } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string;
  subtext: string;
  trend?: string;
  variant?: 'highlight' | 'default';
}

export default function MetricCard({ label, value, subtext, trend, variant = 'default' }: MetricCardProps) {
  return (
    <div className={`p-8 rounded-[2rem] flex flex-col justify-between h-48 border transition-all glass glass-hover ${
      variant === 'highlight' 
        ? 'md:col-span-2' 
        : ''
    }`}>
      <div>
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{label}</span>
        <h3 className={`text-3xl font-black font-display mt-1 tracking-tight ${variant === 'highlight' ? 'text-gradient' : 'text-white'}`}>
          {value}
        </h3>
      </div>
      
      {trend ? (
        <div className="flex items-center gap-2 text-primary font-bold text-sm">
          <TrendingUp size={16} />
          <span>{trend}</span>
        </div>
      ) : (
        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{subtext}</p>
      )}
    </div>
  );
}
