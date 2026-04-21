/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FlaskConical, Layers, UserCheck, LineChart } from 'lucide-react';
import { motion } from 'motion/react';

const navItems = [
  { icon: FlaskConical, label: 'Molecular Library', active: false },
  { icon: Layers, label: 'Batch Operations', active: true },
  { icon: UserCheck, label: 'Access Control', active: false },
  { icon: LineChart, label: 'Research Insights', active: false },
];

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen fixed left-0 top-0 glass flex flex-col py-8 px-4 z-50 border-r-0 border-y-0 rounded-r-[2.5rem]">
      <div className="mb-10 px-4">
        <span className="text-xl font-black text-white font-display tracking-tight flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white text-lg font-bold shadow-lg shadow-primary/20">C</div>
          Clinical Curator
        </span>
      </div>
      <nav className="flex flex-col gap-y-2">
        {navItems.map((item) => (
          <a
            key={item.label}
            href="#"
            className={`flex items-center gap-3 px-4 py-3 transition-all duration-300 group relative rounded-xl ${
              item.active
                ? 'bg-white/10 text-white font-bold border border-white/10 shadow-sm shadow-black/20'
                : 'text-slate-400 font-medium hover:text-white hover:bg-white/5'
            }`}
          >
            <item.icon size={20} className={item.active ? 'text-primary' : 'text-slate-400 group-hover:text-white'} />
            <span className="font-display text-sm">{item.label}</span>
          </a>
        ))}
      </nav>
    </aside>
  );
}
