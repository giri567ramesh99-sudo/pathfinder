import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  FileWarning, 
  Clock, 
  HelpCircle, 
  CheckCircle2, 
  TrendingUp, 
  AlertTriangle,
  Lightbulb
} from 'lucide-react';
import { SkillGap } from '../types';

interface SkillGapViewProps {
  skillGaps: SkillGap[];
  targetRole: string;
}

export const SkillGapView: React.FC<SkillGapViewProps> = ({ skillGaps, targetRole }) => {
  const [hoveredGap, setHoveredGap] = useState<string | null>(null);

  // Calculate stats
  const totalHours = skillGaps.reduce((sum, gap) => sum + gap.estimatedHoursToBridge, 0);
  const averageGapLevel = skillGaps.length 
    ? Math.round(skillGaps.reduce((acc, gap) => acc + (gap.marketDemand - gap.userLevel), 0) / skillGaps.length)
    : 0;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden" id="skill-gap-analysis-panel">
      {/* Banner */}
      <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-indigo-700 text-xs font-semibold uppercase tracking-wider">
            <FileWarning className="w-4 h-4 text-indigo-600" />
            Phase 3: Market Demands vs. Competency Alignments
          </div>
          <h2 className="text-xl font-heading font-bold text-slate-800">
            Skill Gap Diagnosis for "{targetRole}"
          </h2>
          <p className="text-xs text-slate-500">
            Comparing your transferable status against top-rated demands across Butwal technology corridors and global remote markets.
          </p>
        </div>

        {/* Quick summary cards */}
        <div className="flex gap-4">
          <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl flex items-center gap-3">
            <Clock className="w-5 h-5 text-indigo-600 flex-shrink-0" />
            <div>
              <span className="text-[10px] font-bold text-slate-500 uppercase block">Bridge Estimation</span>
              <span className="text-lg font-mono font-bold text-slate-800">{totalHours} Hours</span>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
            <div>
              <span className="text-[10px] font-bold text-slate-500 uppercase block">Average Dev Gap</span>
              <span className="text-lg font-mono font-bold text-slate-800">+{averageGapLevel}%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* List of gaps */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-4">
              Detailed Competency Comparison Matrix
            </h3>

            <div className="space-y-6">
              {skillGaps.map((gap, index) => {
                const gapPercentage = Math.max(0, gap.marketDemand - gap.userLevel);
                const hasSignificantGap = gapPercentage > 30;

                return (
                  <div 
                    key={index}
                    onMouseEnter={() => setHoveredGap(gap.skillName)}
                    onMouseLeave={() => setHoveredGap(null)}
                    className="space-y-2 p-4 hover:bg-slate-50/50 border border-transparent hover:border-slate-100 rounded-xl transition-all"
                  >
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-slate-800">{gap.skillName}</h4>
                          {hasSignificantGap ? (
                            <span className="text-[9px] font-bold uppercase py-0.5 px-2 bg-amber-100 text-amber-800 rounded">
                              Top Priority
                            </span>
                          ) : (
                            <span className="text-[9px] font-bold uppercase py-0.5 px-2 bg-emerald-100 text-emerald-800 rounded">
                              Moderate Match
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 max-w-lg">
                          {gap.description}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-mono font-bold text-indigo-600 block">
                          ~{gap.estimatedHoursToBridge}h remaining
                        </span>
                      </div>
                    </div>

                    {/* Progress visualizer */}
                    <div className="space-y-1">
                      <div className="relative pt-1">
                        <div className="flex mb-2 items-center justify-between text-[10px] text-slate-400 font-mono">
                          <span className="text-slate-500">Your Current Competency ({gap.userLevel}%)</span>
                          <span className="text-indigo-600 font-bold">Target Market Need ({gap.marketDemand}%)</span>
                        </div>
                        <div className="overflow-hidden h-3 text-xs flex rounded-full bg-slate-100 relative border border-slate-200/60">
                          {/* User level layer */}
                          <div
                            style={{ width: `${gap.userLevel}%` }}
                            className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-indigo-600 rounded-l-full transition-all duration-500"
                          />
                          {/* Gap level representation */}
                          <div
                            style={{ width: `${gapPercentage}%` }}
                            className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-indigo-100/80 transition-all duration-500"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column: Action suggestions and insights */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-slate-100 p-5 rounded-2xl bg-slate-50/50 space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 text-indigo-500" />
                Anytime for Nepal labor guidelines
              </h3>
              
              <div className="space-y-4 font-sans text-xs text-slate-600 leading-relaxed">
                <p>
                  Instead of issuing arbitrary social allowances, Butwal’s digital policy actively funds 
                  and assists the exact **bridging hours** mapped on your console.
                </p>
                <div className="p-3.5 bg-white border border-indigo-50 rounded-xl space-y-1.5">
                  <span className="text-[10px] uppercase font-bold text-indigo-700 block">
                    Target Bridge Hours Goal
                  </span>
                  <p className="text-slate-700 font-medium leading-relaxed">
                    By dedicating just **15 hours a week** online or at local center networks, 
                    this complete target gap can be breached in approximately <strong className="text-slate-900">{(totalHours / 15).toFixed(1)} weeks</strong>.
                  </p>
                </div>
                <p className="text-[11px] text-slate-500">
                  *Studies are supported via public space libraries situated at Lumbini Province IT Centers which host free high-speed broadband and offline workspace grids.
                </p>
              </div>
            </div>

            {/* Quick tips based on hovered gap or selected elements */}
            <div className="p-5 border border-amber-100 bg-amber-50/25 rounded-2xl space-y-3">
              <span className="text-[10px] font-bold text-amber-800 uppercase bg-amber-100 px-2 py-0.5 rounded-md inline-block">
                Municipal Resource Matcher
              </span>
              <h4 className="text-sm font-bold text-slate-800">Free Regional Bootcamps available</h4>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                The Mayor's office sponsors localized certification drives matching the exact parameters of these profiles. 
                Move to **Phase 4: Actionable Roadmap** to load your direct study modules.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
