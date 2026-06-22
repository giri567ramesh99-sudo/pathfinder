import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, 
  MapPin, 
  Percent, 
  Sparkles, 
  BookmarkCheck, 
  Coins, 
  CheckCircle2, 
  Hourglass, 
  FileText, 
  MessageSquare,
  ArrowRight,
  UserCheck
} from 'lucide-react';
import { NeutralMatch, ApplicationOutcome } from '../types';

interface NeutralMatcherProps {
  matches: NeutralMatch[];
  userName: string;
}

export const NeutralMatcher: React.FC<NeutralMatcherProps> = ({ matches, userName }) => {
  // Simulating active applications
  const [applications, setApplications] = useState<Record<string, ApplicationOutcome>>({});
  const [loadingMatchId, setLoadingMatchId] = useState<string | null>(null);

  // Triggering the double-blind feedback loop mock
  const handleApply = (match: NeutralMatch) => {
    setLoadingMatchId(match.id);

    // Simulated short delay for active labor market application verification
    setTimeout(() => {
      let feedback = "";
      let upgrades: string[] = [];

      if (match.type === 'Job') {
        feedback = `Municipal Validator parsed the fit for "${userName}". Employer feedback: "Candidate's deep practical expertise in analog systems is highly valued. We are scheduling a technical assessment. However, please complete your study milestone on ${match.gapSkills[0] || 'Technical calibration'} to seal the final offer."`;
        upgrades = [match.matchingSkills[0] || "Foundational logic"];
      } else if (match.type === 'Internship') {
        feedback = `Municipal Hub Feedback: "Approved! Your capability score represents perfect compliance of transferable sectors. Stipend is guaranteed upon proof of your CTEVT syllabus enrollment."`;
        upgrades = [...match.matchingSkills];
      } else {
        feedback = `Hackathon Council Feedback: "Your entry is highly suitable for Lumbini Provincial Smart City tracks. Team alignment is 100% matched under our community pool."`;
        upgrades = ["Adaptive Learning", "Agility prototyping"];
      }

      setApplications(prev => ({
        ...prev,
        [match.id]: {
          matchId: match.id,
          status: 'FeedbackReceived',
          employerFeedback: feedback,
          skillsUpgraded: upgrades
        }
      }));
      setLoadingMatchId(null);
    }, 1200);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden" id="neutral-opportunities-matcher">
      {/* Banner */}
      <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-indigo-700 text-xs font-semibold uppercase tracking-wider">
            <UserCheck className="w-4 h-4 text-indigo-600" />
            Phase 5 &amp; 6: Bias-Free Placement &amp; Feedback Logs
          </div>
          <h2 className="text-xl font-heading font-bold text-slate-800">
            Neutral Competency Matcher (Double-Blind)
          </h2>
          <p className="text-xs text-slate-500 font-sans">
            Employers see only your **capability index statistics** on this registry, completely erasing geographic, gender, age, or credential bias in Nepal.
          </p>
        </div>

        {/* Quick reminder on double blind */}
        <div className="bg-emerald-50 border border-emerald-100 p-3 h-auto max-w-sm rounded-xl text-xs text-emerald-800 flex items-start gap-2">
          <Sparkles className="w-4.5 h-4.5 text-emerald-500 flex-shrink-0 mt-0.5" />
          <p className="font-sans">
            **Eradicating credential bias:** The platform masks candidate names and lists profile records as **Butwal Competency ID #{Math.floor(Math.random() * 90000 + 10000)}** to employers.
          </p>
        </div>
      </div>

      <div className="p-6 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Opportunities list */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-4">
              Matched Opportunities Based Solely on Alignments
            </h3>

            <div className="space-y-6">
              {matches.length > 0 ? (
                matches.map((match) => {
                  const appStatus = applications[match.id];
                  const isLoading = loadingMatchId === match.id;

                  return (
                    <div 
                      key={match.id} 
                      className="border border-slate-200 hover:border-slate-300 bg-white rounded-2xl p-6 transition-all space-y-4 shadow-sm"
                    >
                      {/* Match Header */}
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                              {match.type}
                            </span>
                            <span className="text-xs text-slate-500 font-sans flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5" />
                              {match.location}
                            </span>
                          </div>
                          <h4 className="text-base font-bold text-slate-800 mt-2 font-heading">
                            {match.title}
                          </h4>
                          <p className="text-xs text-slate-400 font-mono italic mt-1 bg-slate-50 px-2 py-1 rounded inline-block">
                            Client Code: {match.anonymousEmployer}
                          </p>
                        </div>

                        {/* Match Percent Badge */}
                        <div className="text-center p-3 bg-indigo-50 border border-indigo-100 rounded-xl">
                          <span className="text-[9px] font-bold text-indigo-700 uppercase block tracking-wider font-mono">
                            Affinity
                          </span>
                          <span className="text-xl font-mono font-extrabold text-indigo-800">
                            {match.matchScore}%
                          </span>
                        </div>
                      </div>

                      {/* Matching vs gap parameters */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-slate-100 py-3 text-xs">
                        <div className="space-y-2">
                          <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest block">
                            Matched Strengths
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {match.matchingSkills.map((v, i) => (
                              <span key={i} className="bg-emerald-50 text-emerald-800 text-[10px] font-semibold px-2 py-1 rounded border border-emerald-100 font-sans">
                                ✓ {v}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest block">
                            Identified Gaps
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {match.gapSkills.map((v, i) => (
                              <span key={i} className="bg-amber-50 text-amber-800 text-[10px] font-semibold px-2 py-1 rounded border border-amber-100 font-sans">
                                ⚠ {v}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Explanatory logic */}
                      <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block font-sans">
                          Unbiased Affinity reasoning
                        </span>
                        <p className="text-[11px] text-slate-600 leading-relaxed font-sans">
                          {match.relevanceExplanation}
                        </p>
                      </div>

                      {/* Footer Actions */}
                      <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-100/60">
                        <div className="flex items-center gap-1.5 text-xs text-slate-600">
                          <Coins className="w-4 h-4 text-emerald-500" />
                          <span className="font-mono font-semibold">{match.compensation}</span>
                        </div>

                        {appStatus ? (
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-5 border border-emerald-100 px-3 py-1.5 rounded-lg">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            <span>Applied Securely</span>
                          </div>
                        ) : (
                          <motion.button
                            onClick={() => handleApply(match)}
                            disabled={isLoading}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold uppercase tracking-wider px-4 py-2 rounded-lg shadow-sm flex items-center gap-2"
                          >
                            {isLoading ? (
                              <>
                                <span className="w-3.5 h-3.5 border-2 border-white/25 border-t-white rounded-full animate-spin"></span>
                                <span>Verifying...</span>
                              </>
                            ) : (
                              <>
                                <span>Blind Apply with 1 Click</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </>
                            )}
                          </motion.button>
                        )}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-12 text-slate-400 text-xs font-sans">
                  No active matched opportunities loaded. Use Step 1 or 2 to ingest a candidate profile context above.
                </div>
              )}
            </div>
          </div>

          {/* Right column: Dynamic active feedback simulator logs */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-slate-200 p-5 rounded-2xl bg-slate-50/50 space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <BookmarkCheck className="w-5 h-5 text-indigo-500" />
                Phase 6: Municipal feedback &amp; active retargeting loops
              </h3>

              <div className="space-y-4">
                <p className="text-xs text-slate-600 font-sans leading-relaxed">
                  When you submit applications on this system, municipal coordinators actively consult the hiring enterprise. 
                  Below are real-time, constructive feedback snippets and recommendations triggered based on your submissions.
                </p>

                <div className="space-y-4">
                  {Object.keys(applications).length > 0 ? (
                    (Object.values(applications) as ApplicationOutcome[]).map((app, idx) => {
                      const opportunityDetails = matches.find(m => m.id === app.matchId);

                      return (
                        <motion.div 
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          key={idx} 
                          className="bg-white p-4 border border-slate-200 rounded-xl space-y-3 shadow-inner"
                        >
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-bold text-slate-700">{opportunityDetails?.title || "Target Application"}</span>
                            <span className="text-[9px] uppercase tracking-wider font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                              Feedback Issued
                            </span>
                          </div>

                          <p className="text-xs text-slate-600 leading-relaxed font-sans italic bg-slate-50 p-3 rounded-lg border-l-2 border-indigo-400">
                            {app.employerFeedback}
                          </p>

                          {app.skillsUpgraded && app.skillsUpgraded.length > 0 && (
                            <div className="space-y-1.5">
                              <span className="text-[10px] uppercase font-bold text-emerald-600 tracking-wider block font-sans">
                                Skills upgrades acknowledged
                              </span>
                              <div className="flex flex-wrap gap-1">
                                {app.skillsUpgraded.map((skill, si) => (
                                  <span key={si} className="text-[9px] font-mono font-semibold bg-emerald-50 text-emerald-800 py-0.5 px-2 rounded border border-emerald-100">
                                    + {skill} Level Up!
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </motion.div>
                      );
                    })
                  ) : (
                    <div className="text-center py-12 bg-white border border-dashed border-slate-200 rounded-xl space-y-2">
                      <MessageSquare className="w-8 h-8 text-slate-300 mx-auto" />
                      <p className="text-xs text-slate-400">
                        No active feedback logs inside the sandbox. Apply to any of the matched options on the left to simulate automated municipal employer response loops.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
