/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Bell } from 'lucide-react';

export default function TopBar() {
  return (
    <header className="flex items-center justify-between px-10 w-full h-20 sticky top-0 z-40 bg-white/5 backdrop-blur-xl border-b border-white/10">
      <h1 className="font-display text-2xl font-bold text-gradient">Molecular Insights</h1>
      <div className="flex items-center gap-6">
        <nav className="flex gap-8 mr-8">
          <a href="#" className="text-sm font-semibold text-white/90">Curator</a>
          <a href="#" className="text-sm font-semibold text-white/50 hover:text-white transition-colors">Datasets</a>
          <a href="#" className="text-sm font-semibold text-white/50 hover:text-white transition-colors">Infrastructure</a>
        </nav>
        <button className="hover:bg-white/10 rounded-xl p-2 transition-colors relative border border-transparent hover:border-white/10">
          <Bell size={20} className="text-slate-400" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-pink-500 rounded-full shadow-[0_0_10px_rgba(236,72,153,0.5)]" />
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-white/10">
          <div className="text-right">
            <p className="text-sm font-bold text-white">Dr. Aris Thorne</p>
            <p className="text-xs text-primary font-bold">Principal Investigator</p>
          </div>
          <div className="w-10 h-10 rounded-full border border-primary/50 p-0.5">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRl_qmbLJ7vr8aSelSZa9aGss23BEmEzeuzLDYAI8BrJ4oeP_mhGoSqNqK9COpTNDsqEGfrzJoytaNeZCb97qwTS_3_RB-UozjYk9WjLYkuJtwM3x6AlsHKGdnI94DFaMd5JPi2hHz18hgqshYp1v-WRlCuJ07oH1Vn62-CvNaAbOPcf7wp4b1HsJTeHDMpXcC0OXp9uc73_8xzYWZE8C_JpzDHwHtyKzIcxdg9kn7Lzwi2hqP2MMjNYCbSBMQamxezCoDD-pmNLs"
              alt="Dr. Aris Thorne"
              className="w-full h-full rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
