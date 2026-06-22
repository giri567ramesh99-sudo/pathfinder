import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Milestone, 
  BookOpen, 
  CheckCircle2, 
  ExternalLink, 
  MapPin, 
  Compass,
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import { RoadmapStep } from '../types';

interface ActionRoadmapViewProps {
  roadmap: RoadmapStep[];
  userName: string;
}

export const ActionRoadmapView: React.FC<ActionRoadmapViewProps> = ({ roadmap, userName }) => {
  // Checkboxes list state to track user progress
  const [completedActions, setCompletedActions] = useState<Record<string, boolean>>({});

  // Toggle sub-task status
  const handleToggleAction = (stepId: number, idx: number) => {
    const key = `${stepId}-${idx}`;
    setCompletedActions(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Calculate total progress
  const allSubtasks = roadmap.flatMap(step => step.actions.map((_, i) => `${step.id}-${i}`));
  const completedCount = allSubtasks.filter(k => completedActions[k]).length;
  const progressPercent = allSubtasks.length ? Math.round((completedCount / allSubtasks.length) * 100) : 0;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden" id="action-roadmap-panel">
      {/* Banner */}
      <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-indigo-700 text-xs font-semibold uppercase tracking-wider">
            <Milestone className="w-4 h-4 text-indigo-600" />
            Phase 4: Time-Bound Skill-Up Action Paths
          </div>
          <h2 className="text-xl font-heading font-bold text-slate-800">
            Roadmap for {userName || "Butwal Aspirant"}
          </h2>
          <p className="text-xs text-slate-500 font-sans">
            A specialized 3-step training syllabus designed to turn your transferable competencies into active digital hiring points.
          </p>
        </div>

        {/* Progress Tracker */}
        <div className="w-full md:w-64 bg-slate-100/80 border border-slate-200 p-4 rounded-xl space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="font-semibold text-slate-600">Roadmap Progress:</span>
            <span className="font-mono font-bold text-indigo-700">{progressPercent}% Completed</span>
          </div>
          <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
            <motion.div 
              className="bg-indigo-600 h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <p className="text-[10px] text-slate-500 font-sans">
            Tick sub-tasks below to calculate progress.
          </p>
        </div>
      </div>

      <div className="p-6 md:p-8">
        <div className="max-w-3xl mx-auto relative">
          {/* Timeline Center Line */}
          <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-slate-100 hidden md:block" />

          {/* Timeline Steps */}
          <div className="space-y-12">
            {roadmap.map((step, stepIdx) => {
              const isStepCompleted = step.actions.every((_, i) => completedActions[`${step.id}-${i}`]);

              return (
                <div key={step.id} className="relative flex flex-col md:flex-row gap-6 md:gap-12 group">
                  
                  {/* Timeline Badge/Icon */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-full border-2 flex items-center justify-center bg-white z-10 transition-all shadow-sm md:absolute md:left-0 md:top-1 ${
                    isStepCompleted 
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-600' 
                      : 'border-slate-200 text-slate-400 group-hover:border-indigo-400'
                  }">
                    {isStepCompleted ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                    ) : (
                      <span className="text-sm font-mono font-bold text-slate-600">0{stepIdx + 1}</span>
                    )}
                  </div>

                  {/* Content Board */}
                  <div className="flex-1 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all md:ml-16 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <div className="space-y-0.5">
                        <span className="text-[10px] text-indigo-600 font-bold tracking-wider uppercase block">
                          {step.timeBound}
                        </span>
                        <h3 className="text-base font-bold text-slate-800">
                          {step.milestone}
                        </h3>
                      </div>
                      <span className="text-[10px] font-bold text-slate-500 bg-slate-100/80 px-2 py-0.5 rounded-md self-start sm:self-center font-mono">
                        Step {step.id} of 3
                      </span>
                    </div>

                    {/* Actions checkboxes */}
                    <div className="space-y-3">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                        Required Actions (Check to Complete)
                      </p>
                      <div className="space-y-2.5">
                        {step.actions.map((action, actionIdx) => {
                          const actionKey = `${step.id}-${actionIdx}`;
                          const isDone = !!completedActions[actionKey];

                          return (
                            <button
                              key={actionIdx}
                              type="button"
                              onClick={() => handleToggleAction(step.id, actionIdx)}
                              className="w-full text-left flex items-start gap-3 p-2.5 hover:bg-slate-50 rounded-lg border border-transparent hover:border-slate-100 transition-all font-sans"
                            >
                              <div className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-colors ${
                                isDone 
                                  ? 'bg-emerald-500 border-emerald-500 text-white' 
                                  : 'border-slate-300 bg-white'
                              }`}>
                                {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                              </div>
                              <span className={`text-xs leading-relaxed ${isDone ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                                {action}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Resources section */}
                    <div className="space-y-2 pt-3 border-t border-slate-100">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                        Affiliated learning resources
                      </p>
                      <div className="flex flex-wrap gap-3">
                        {step.resources.map((res, resIdx) => (
                          <a
                            key={resIdx}
                            href={res.url !== '#' ? res.url : undefined}
                            target={res.url !== '#' ? "_blank" : undefined}
                            rel="noopener noreferrer"
                            className="bg-indigo-50/50 hover:bg-indigo-50 border border-indigo-100 text-[11px] font-medium text-slate-700 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors font-sans"
                          >
                            <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                            <span>{res.name}</span>
                            <span className="text-[9px] text-slate-400 bg-white px-1.5 py-0.5 rounded border border-slate-100">
                              {res.platform}
                            </span>
                            {res.url !== '#' && <ExternalLink className="w-3 h-3 text-slate-400" />}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
