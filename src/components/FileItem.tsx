/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FileText, Table, CheckCircle2, MoreVertical } from 'lucide-react';
import { motion } from 'motion/react';

interface FileItemProps {
  name: string;
  count: string;
  size: string;
  progress: number;
  completed?: boolean;
}

export default function FileItem({ name, count, size, progress, completed }: FileItemProps) {
  return (
    <div className={`p-6 transition-colors ${completed ? 'bg-white/5' : 'bg-transparent'}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className={`p-2 rounded-xl border ${completed ? 'bg-primary/20 border-primary/30' : 'bg-white/5 border-white/10'}`}>
            {name.endsWith('.csv') ? (
              <Table size={20} className={completed ? 'text-primary' : 'text-slate-400'} />
            ) : (
              <FileText size={20} className={completed ? 'text-primary' : 'text-slate-400'} />
            )}
          </div>
          <div>
            <p className="font-semibold text-white">{name}</p>
            <p className="text-xs text-slate-400">
              {completed ? 'Validated' : `${count}`} • {size}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {completed ? (
            <div className="px-3 py-1 bg-primary/20 border border-primary/30 rounded-full flex items-center gap-1.5">
              <CheckCircle2 size={12} className="text-primary" />
              <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Ready</span>
            </div>
          ) : (
            <span className="text-sm font-bold text-primary">{progress}%</span>
          )}
          <button className="text-slate-500 hover:text-white transition-colors">
            <MoreVertical size={16} />
          </button>
        </div>
      </div>
      
      {!completed && (
        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-linear-to-r from-primary to-pink-500 rounded-full"
          />
        </div>
      )}
    </div>
  );
}
