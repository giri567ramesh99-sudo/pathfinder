import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  MapPin, 
  Cpu, 
  ClipboardList, 
  Milestone, 
  UserCheck, 
  HelpCircle, 
  Briefcase,
  Layers,
  Sparkles,
  RefreshCw,
  Clock,
  GraduationCap,
  Languages,
  Award
} from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { MayorHub } from './components/MayorHub';
import { TalentGraphView } from './components/TalentGraphView';
import { SkillGapView } from './components/SkillGapView';
import { ActionRoadmapView } from './components/ActionRoadmapView';
import { NeutralMatcher } from './components/NeutralMatcher';
import { LearningHub } from './components/LearningHub';
import { OpportunityPortal } from './components/OpportunityPortal';
import { GovVacanciesView } from './components/GovVacanciesView';
import { IngestionResult } from './types';

export default function App() {
  const { language, setLanguage, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'hub' | 'graph' | 'gap' | 'roadmap' | 'matches' | 'learning' | 'gigs' | 'gov-jobs'>('hub');
  const [currentProfile, setCurrentProfile] = useState<IngestionResult | null>(null);
  const [isSimulated, setIsSimulated] = useState(false);
  const [activeProfileId, setActiveProfileId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [time, setTime] = useState(new Date());

  const [completedTracks, setCompletedTracks] = useState<string[]>(() => {
    const saved = localStorage.getItem('butwal_completed_tracks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('butwal_completed_tracks', JSON.stringify(completedTracks));
  }, [completedTracks]);

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Pre-load Ramesh's profile on startup for an instant high-quality bento dashboard view
  useEffect(() => {
    const loadDefaultCandidate = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('/api/analyze-profile', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ profilePresetKey: 'brick-kiln-pivot' })
        });
        const resData = await response.json();
        if (resData.success) {
          setCurrentProfile(resData.data);
          setIsSimulated(resData.isSimulated);
          setActiveProfileId('brick-kiln-pivot');
        }
      } catch (err) {
        console.error("Failed to preload default candidate scenario.", err);
      } finally {
        setIsLoading(false);
      }
    };
    loadDefaultCandidate();
  }, []);

  // Handler for loading profile (from presets or custom upload)
  const handleProfileLoaded = (data: IngestionResult, simStatus: boolean) => {
    setCurrentProfile(data);
    setIsSimulated(simStatus);
    // Auto-advance tab to high-impact Talent Graph view to show the result immediately!
    setActiveTab('graph');
  };

  const getFormatTime = () => {
    return time.toUTCString().replace('GMT', 'UTC');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 leading-normal flex flex-col justify-between">
      {/* Top Header Navigation */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Logo & Slogan pairing */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-indigo-100">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-extrabold tracking-tight text-slate-800">{t("muni_title")}</span>
                <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-ping"></span>
              </div>
              <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-mono">
                {t("muni_sub")}
              </p>
            </div>
          </div>

          {/* Time, District Badge & Language Selector */}
          <div className="flex items-center gap-4 sm:gap-6">
            
            {/* Bilingual Switcher Control */}
            <div className="flex items-center gap-1 bg-slate-100/80 p-0.5 rounded-xl border border-slate-200/60">
              <button
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 rounded-lg text-[10px] font-extrabold uppercase tracking-wide transition-all cursor-pointer ${
                  language === 'en'
                    ? 'bg-white text-slate-900 shadow-sm font-black'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('ne')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                  language === 'ne'
                    ? 'bg-white text-slate-900 shadow-sm font-semibold'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                नेपाली
              </button>
            </div>

            {/* Desktop-only details */}
            <div className="hidden md:flex items-center gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-500 font-mono bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-lg">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>{getFormatTime()}</span>
              </div>

              <div className="text-right text-xs">
                <span className="text-slate-400 block font-mono">{t("lumbini")}</span>
                <span className="font-bold text-slate-700 flex items-center justify-end gap-1">
                  <MapPin className="w-3 h-3 text-red-500" />
                  {t("nepal")}
                </span>
              </div>
            </div>

          </div>

        </div>
      </header>

      {/* Main Container Wrapper */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-8">
        
        {/* Core Multi-Step Active Labour Program Navigation Strip */}
        <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1">
            
            <button
              onClick={() => setActiveTab('hub')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                activeTab === 'hub'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
              }`}
            >
              <Building2 className="w-4 h-4" />
              {t("tab_ingestion")}
            </button>

            <button
              onClick={() => {
                if (currentProfile) setActiveTab('graph');
              }}
              disabled={!currentProfile}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                !currentProfile 
                  ? 'opacity-40 cursor-not-allowed text-slate-300' 
                  : activeTab === 'graph'
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
              }`}
            >
              <Cpu className="w-4 h-4" />
              {t("tab_graph")}
            </button>

            <button
              onClick={() => {
                if (currentProfile) setActiveTab('gap');
              }}
              disabled={!currentProfile}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                !currentProfile 
                  ? 'opacity-40 cursor-not-allowed text-slate-300' 
                  : activeTab === 'gap'
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
              }`}
            >
              <ClipboardList className="w-4 h-4" />
              {t("tab_gap")}
            </button>

            <button
              onClick={() => {
                if (currentProfile) setActiveTab('roadmap');
              }}
              disabled={!currentProfile}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                !currentProfile 
                  ? 'opacity-40 cursor-not-allowed text-slate-300' 
                  : activeTab === 'roadmap'
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
              }`}
            >
              <Milestone className="w-4 h-4" />
              {t("tab_roadmap")}
            </button>

            <button
              onClick={() => {
                if (currentProfile) setActiveTab('matches');
              }}
              disabled={!currentProfile}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                !currentProfile 
                  ? 'opacity-40 cursor-not-allowed text-slate-300' 
                  : activeTab === 'matches'
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              {t("tab_match")}
            </button>

            <button
              onClick={() => setActiveTab('learning')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                activeTab === 'learning'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              {t("tab_learning")}
            </button>

            <button
              onClick={() => setActiveTab('gigs')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                activeTab === 'gigs'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              {t("tab_gigs")}
            </button>

            <button
              onClick={() => setActiveTab('gov-jobs')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                activeTab === 'gov-jobs'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
              }`}
            >
              <Building2 className="w-4 h-4" />
              {t("tab_gov")}
            </button>

          </div>

          <div className="text-right px-3 py-1 font-sans text-xs">
            {currentProfile ? (
              <span className="text-slate-500 flex items-center gap-1.5 justify-end">
                <span>{t("active_profile")}:</span>
                <strong className="text-indigo-600 font-bold bg-indigo-50/80 border border-indigo-100 px-2 py-0.5 rounded-full block">
                  {currentProfile.name}
                </strong>
                {isSimulated && (
                  <span className="text-[9px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded-full font-bold">
                    SIMULATED
                  </span>
                )}
                
                {/* Mini Digital Badges visual indicators */}
                {(completedTracks.length > 0) && (
                  <span className="flex items-center gap-1 pl-1 ml-1 border-l border-slate-250">
                    {completedTracks.includes('solar-operations') && completedTracks.includes('smart-farming-iot') && (
                      <span 
                        className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-white cursor-help hover:scale-115 transition-all shadow-sm"
                        title={language === 'ne' ? 'अनलक: हरित ग्रिड अग्रगामी' : 'Unlocked: Eco-Grid Pioneer Badge!'}
                      >
                        <Award className="w-3 h-3 text-white" />
                      </span>
                    )}
                    {completedTracks.includes('digital-bookkeeping') && completedTracks.includes('web-development') && (
                      <span 
                        className="w-5 h-5 rounded-full bg-cyan-600 flex items-center justify-center text-white cursor-help hover:scale-115 transition-all shadow-sm"
                        title={language === 'ne' ? 'अनलक: डिजिटल वित्तीय वास्तुकार' : 'Unlocked: Digital Architect Badge!'}
                      >
                        <Cpu className="w-3 h-3 text-white" />
                      </span>
                    )}
                    {completedTracks.length >= 3 && (
                      <span 
                        className="w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center text-white cursor-help hover:scale-115 transition-all shadow-sm"
                        title={language === 'ne' ? 'अनलक: लचिलोपन नेतृत्वकर्ता' : 'Unlocked: Resiliency Leader Badge!'}
                      >
                        <Sparkles className="w-3 h-3 text-white" />
                      </span>
                    )}
                  </span>
                )}
              </span>
            ) : (
              <span className="text-slate-400 italic">{t("no_profile")}</span>
            )}
          </div>
        </div>

        {/* Global Loading screen */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-24 space-y-4 bg-white border border-slate-200 rounded-2xl">
            <span className="relative flex h-10 w-10">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-10 w-10 bg-indigo-600 flex items-center justify-center">
                <RefreshCw className="w-5 h-5 text-white animate-spin" />
              </span>
            </span>
            <div className="text-center space-y-1">
              <p className="text-sm font-bold text-slate-800 font-mono">CALCULATING CAPABILITY TRANSFERS</p>
              <p className="text-xs text-slate-500">Mapping bricks, books, and scripts into modern target grids...</p>
            </div>
          </div>
        )}

        {/* Active Tab Screen Renderings */}
        {!isLoading && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'hub' && (
                <MayorHub
                  onProfileLoaded={handleProfileLoaded}
                  isLoading={isLoading}
                  setIsLoading={setIsLoading}
                  activeProfileId={activeProfileId}
                  setActiveProfileId={setActiveProfileId}
                />
              )}

              {activeTab === 'graph' && currentProfile && (
                <TalentGraphView 
                  graph={currentProfile.talentGraph} 
                  name={currentProfile.name} 
                  pivotAnalysis={currentProfile.pivotAnalysis}
                />
              )}

              {activeTab === 'gap' && currentProfile && (
                <SkillGapView 
                  skillGaps={currentProfile.skillGaps} 
                  targetRole={currentProfile.targetRole} 
                />
              )}

              {activeTab === 'roadmap' && currentProfile && (
                <ActionRoadmapView 
                  roadmap={currentProfile.roadmap} 
                  userName={currentProfile.name} 
                />
              )}

              {activeTab === 'matches' && currentProfile && (
                <NeutralMatcher 
                  matches={currentProfile.matches} 
                  userName={currentProfile.name} 
                />
              )}

              {activeTab === 'learning' && (
                <LearningHub 
                  completedTracks={completedTracks}
                  setCompletedTracks={setCompletedTracks}
                />
              )}

              {activeTab === 'gigs' && (
                <OpportunityPortal />
              )}

              {activeTab === 'gov-jobs' && (
                <GovVacanciesView />
              )}
            </motion.div>
          </AnimatePresence>
        )}

      </main>

      {/* Official Footnotes Bulletin Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-slate-800 pb-8">
            <div className="md:col-span-8 space-y-2">
              <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs uppercase tracking-wider font-mono">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                {t("almp_title")}
              </div>
              <p className="text-slate-400 text-xs leading-relaxed max-w-3xl">
                {t("almp_desc")}
              </p>
            </div>
            
            {/* Regional Support stamp */}
            <div className="md:col-span-4 flex md:justify-end">
              <div className="p-4 bg-slate-800/60 border border-slate-700/60 rounded-xl space-y-1 text-xs text-slate-300 max-w-xs">
                <span className="font-bold text-slate-200 font-heading block">{t("support_title")}</span>
                <p className="text-[11px] text-slate-400 leading-snug">
                  {t("support_desc")}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center text-[11px] text-slate-500 font-sans gap-4">
            <span>{t("copyright")}</span>
            <span>{t("security_level")}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
