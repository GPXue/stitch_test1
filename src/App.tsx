/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  UploadCloud, 
  Settings2, 
  ChevronDown, 
  Play, 
  Database, 
  CloudCheck,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import FileItem from './components/FileItem';
import MetricCard from './components/MetricCard';

export default function App() {
  const [activePipeline, setActivePipeline] = useState('ADMET Toxicity Profiling');
  const [isSyncing, setIsSyncing] = useState(true);

  return (
    <div className="flex min-h-screen">
      <div className="mesh-bg" />
      <Sidebar />
      <main className="flex-1 ml-64 min-h-screen">
        <TopBar />
        
        <section className="p-10 max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="mb-12">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm font-bold tracking-widest text-primary uppercase"
            >
              Operation Center
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl font-extrabold text-white mt-2 tracking-tight font-display"
            >
              Molecular Batch Upload
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-400 mt-4 max-w-2xl leading-relaxed font-medium"
            >
              Streamline your research workflow by ingesting SMILES or SDF datasets directly into the curation engine. 
              Select a computational pipeline to initiate automated refinement and descriptor calculation.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Left Column: Upload & Queue */}
            <div className="lg:col-span-2 space-y-8">
              {/* Drag & Drop Zone */}
              <motion.div 
                whileHover={{ scale: 1.005 }}
                className="glass rounded-3xl p-12 flex flex-col items-center justify-center text-center transition-all hover:bg-white/10 cursor-pointer group"
              >
                <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mb-6 border border-primary/30 shadow-lg shadow-primary/10 group-hover:scale-110 transition-transform">
                  <UploadCloud size={32} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white font-display">Drop datasets to begin curation</h3>
                <p className="text-slate-400 mt-2 max-w-md font-medium text-sm">
                  Supported formats: .SMI, .SDF, .CSV (SMILES column required). Maximum batch size 500MB.
                </p>
                <button className="mt-8 px-8 py-3 bg-white text-slate-900 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-slate-100 transition-all shadow-md">
                  Browse Local Files
                </button>
              </motion.div>

              {/* File Queue */}
              <div className="glass rounded-3xl overflow-hidden shadow-sm">
                <div className="px-6 py-4 border-b border-white/10 flex justify-between items-center bg-white/5">
                  <h4 className="font-bold text-slate-400 text-sm uppercase tracking-wider">Queue Management</h4>
                  <span className="bg-primary/20 border border-primary/30 text-primary text-[10px] px-2 py-0.5 rounded-full font-bold">3 FILES ACTIVE</span>
                </div>
                <div className="divide-y divide-white/5">
                  <FileItem 
                    name="neuro_antagonists_v4.sdf" 
                    count="1,240 Molecules" 
                    size="42.4 MB" 
                    progress={82} 
                  />
                  <FileItem 
                    name="kinase_inhibitors_primary.csv" 
                    count="8,400 SMILES Strings" 
                    size="12.1 MB" 
                    progress={45} 
                  />
                  <FileItem 
                    name="reference_library_alpha.smi" 
                    count="500 Molecules" 
                    size="Validated" 
                    progress={100} 
                    completed 
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Pipeline Config */}
            <div className="space-y-6">
              <div className="glass rounded-3xl p-8 shadow-sm">
                <h4 className="text-sm font-bold text-white mb-6 flex items-center gap-2">
                  <Settings2 size={18} className="text-primary" />
                  Pipeline Configuration
                </h4>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-2 tracking-wide">
                      Analysis Pipeline
                    </label>
                    <div className="relative">
                      <select 
                        value={activePipeline}
                        onChange={(e) => setActivePipeline(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm font-medium text-white appearance-none focus:ring-2 focus:ring-primary/20 outline-none"
                      >
                        <option className="bg-slate-900">ADMET Toxicity Profiling</option>
                        <option className="bg-slate-900">Lipinski Rule of Five Filter</option>
                        <option className="bg-slate-900">QSAR Activity Prediction</option>
                        <option className="bg-slate-900">3D Conformational Search</option>
                      </select>
                      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" />
                    </div>
                  </div>

                  <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl">
                    <h5 className="text-xs font-bold text-primary mb-1 uppercase tracking-tighter">Pipeline Intelligence</h5>
                    <p className="text-xs text-slate-400 leading-relaxed font-medium">
                      Estimates pharmacokinetics using the latest NeuralSMILE v2.0 model. Expected run time: 4m per 1k molecules.
                    </p>
                  </div>

                  <hr className="border-white/5" />

                  <div className="space-y-4">
                    {[
                      { label: 'Automatic deduplication', checked: true },
                      { label: 'Protonation state check', checked: false },
                      { label: 'Flag unstable scaffolds', checked: true },
                    ].map((opt) => (
                      <label key={opt.label} className="flex items-center gap-3 cursor-pointer group">
                        <div className="relative flex items-center">
                          <input 
                            type="checkbox" 
                            defaultChecked={opt.checked}
                            className="w-4 h-4 rounded-md border border-white/20 bg-white/5 text-primary focus:ring-primary/20 appearance-none checked:bg-primary transition-all cursor-pointer" 
                          />
                          <CheckCircle2 size={10} className="absolute inset-0 m-auto text-white opacity-0 group-has-[:checked]:opacity-100 pointer-events-none" />
                        </div>
                        <span className="text-sm text-slate-300 font-medium group-hover:text-primary transition-colors">
                          {opt.label}
                        </span>
                      </label>
                    ))}
                  </div>

                  <button className="w-full mt-4 py-4 bg-primary text-white rounded-xl font-extrabold text-sm uppercase tracking-widest hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
                    <Play size={18} fill="currentColor" />
                    Execute Batch
                  </button>
                </div>
              </div>

              {/* Help Card */}
              <div className="bg-linear-to-br from-primary/20 to-pink-500/20 border border-white/10 rounded-3xl p-8 text-white relative overflow-hidden group">
                <div className="relative z-10">
                  <h4 className="font-bold font-display mb-2 text-lg">Need bulk support?</h4>
                  <p className="text-sm text-slate-400 mb-4 font-medium">
                    Connect directly to your LIMS database for automated daily syncs and high-throughput ingestion.
                  </p>
                  <a href="#" className="text-xs font-bold underline underline-offset-4 hover:text-white transition-colors uppercase tracking-widest">
                    Setup API Hook
                  </a>
                </div>
                <Database size={160} className="absolute -right-12 -bottom-12 text-white/5 rotate-12 transition-transform group-hover:rotate-0 duration-700" />
              </div>
            </div>
          </div>
        </section>

        {/* Insights Section */}
        <section className="px-10 pb-20 max-w-7xl mx-auto mt-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <MetricCard 
              label="Library Growth" 
              value="+14.2k" 
              subtext="Molecules Added" 
              trend="22% increase this quarter" 
              variant="highlight" 
            />
            <MetricCard 
              label="Active Jobs" 
              value="08" 
              subtext="Processing on Cluster B" 
            />
            <MetricCard 
              label="Storage" 
              value="4.2TB" 
              subtext="68% of node capacity" 
            />
          </div>
        </section>
      </main>

      {/* Floating Success Overlay */}
      <AnimatePresence>
        {isSyncing && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: 50 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed bottom-8 right-8 glass p-4 rounded-2xl flex items-center gap-4 max-w-xs z-50 group"
          >
            <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center shrink-0 border border-primary/30">
              <CloudCheck size={20} className="text-primary" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Auto-Sync Enabled</p>
              <p className="text-[10px] text-slate-400 font-medium">Last successful sync with LIMS: 12 mins ago</p>
            </div>
            <button 
              onClick={() => setIsSyncing(false)}
              className="ml-2 text-slate-500 hover:text-white transition-colors"
            >
              <CheckCircle2 size={12} fill="currentColor" className="opacity-40 group-hover:opacity-100" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
