import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Building2, 
  UserSquare2, 
  FileText, 
  Search, 
  Cpu, 
  HelpCircle, 
  ChevronRight, 
  ArrowRight, 
  Plus, 
  TrendingUp, 
  Award,
  Globe2
} from 'lucide-react';
import { IngestionResult } from '../types';

interface MayorHubProps {
  onProfileLoaded: (data: IngestionResult, isSimulated: boolean) => void;
  isLoading: boolean;
  setIsLoading: (val: boolean) => void;
  activeProfileId: string | null;
  setActiveProfileId: (id: string | null) => void;
}

export const MayorHub: React.FC<MayorHubProps> = ({
  onProfileLoaded,
  isLoading,
  setIsLoading,
  activeProfileId,
  setActiveProfileId,
}) => {
  const [customResume, setCustomResume] = useState('');
  const [githubUser, setGithubUser] = useState('');
  const [targetCareer, setTargetCareer] = useState('Junior Fullstack Web Developer');
  const [apiIndicator, setApiIndicator] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Municipal stats for Butwal
  const municipalStats = [
    { title: "Target Unemployment Rate", value: "0.0%", detail: "Vision 2028 Goals", suffix: "Target", color: "text-emerald-600 bg-emerald-50 border-emerald-200" },
    { title: "Skills-First Registries", value: "1,240+", detail: "Credential-bias Free", suffix: "Talents", color: "text-indigo-600 bg-indigo-50 border-indigo-200" },
    { title: "Successfully Retrained", value: "482", detail: "Traditional to Tech/Clean Energy", suffix: "Pivots", color: "text-amber-600 bg-amber-50 border-amber-200" },
    { title: "Employer Matches", value: "92.4%", detail: "In-Provincial Opportunities", suffix: "Match Rate", color: "text-teal-600 bg-teal-50 border-teal-200" }
  ];

  // Quick preset loading
  const handleLoadPreset = async (presetKey: string) => {
    setIsLoading(true);
    setErrorMessage(null);
    setActiveProfileId(presetKey);

    try {
      const response = await fetch('/api/analyze-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profilePresetKey: presetKey })
      });
      const resData = await response.json();
      if (resData.success) {
        onProfileLoaded(resData.data, resData.isSimulated);
      } else {
        throw new Error(resData.error || "Failed to load candidate.");
      }
    } catch (e: any) {
      setErrorMessage("Error communicating with municipal server. Loading placeholder context. " + e.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Submit custom resume/portfolio to server
  const handleAnalyzeCustom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customResume.trim()) {
      setErrorMessage("Please paste resume text or a brief background first.");
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);
    setActiveProfileId('custom');

    try {
      const response = await fetch('/api/analyze-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText: customResume,
          githubUser: githubUser,
          targetCareer: targetCareer
        })
      });
      const resData = await response.json();
      if (response.ok && resData.success) {
        onProfileLoaded(resData.data, resData.isSimulated);
        if (resData.isSimulated) {
          setApiIndicator("Showing intelligent simulation. For real-time autonomous Gemini parsing of your custom resume, set your GEMINI_API_KEY inside the Secrets panel.");
        } else {
          setApiIndicator(null);
        }
      } else {
         throw new Error(resData.error || "Failed parser connection.");
      }
    } catch (err: any) {
      setErrorMessage("Municipal system connection error. Switched to fallback local context. " + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8" id="mayor-hub-portal">
      {/* Policy banner */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-6 md:p-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-gradient-to-r from-slate-50 to-white">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2 text-indigo-700 text-xs font-semibold tracking-wider uppercase">
              <Building2 className="w-4 h-4 text-indigo-600" />
              Butwal Metropolitan City Office
            </div>
            <h1 className="text-3xl font-heading font-bold text-slate-800 tracking-tight sm:text-4xl">
              AI Opportunity Intelligence Platform
            </h1>
            <p className="text-slate-600 leading-relaxed text-sm md:text-base">
              A public initiative supported by the **Mayor of Butwal** to eradicate municipal unemployment. 
              By adapting the **Anytime for Nepal newly Framework**, we transform traditional "diploma-only" credentials 
              into a rich, multi-dimensional **Skills-First ecosystem** for Nepal's digital age.
            </p>
          </div>
          <div className="flex flex-col items-start md:items-end gap-1 bg-indigo-50/70 p-4 border border-indigo-100 rounded-xl max-w-[280px]">
            <span className="text-xs font-medium text-indigo-800 bg-indigo-100 px-2 py-0.5 rounded-full block">
              Municipal Decree
            </span>
            <p className="text-xs font-serif italic text-slate-700 pt-1">
              "Every citizen deserves a biased-free, transparent pathway to the modern digital economy. We replace traditional certificates with validated competencies."
            </p>
            <p className="text-[10px] font-bold text-slate-600 pt-1">
              — Mayor's Office, Butwal Municipality
            </p>
          </div>
        </div>

        {/* Localized stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-slate-100">
          {municipalStats.map((stat, idx) => (
            <div key={idx} className="p-6 space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
                {stat.title}
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-mono font-bold text-slate-800 tracking-tight">
                  {stat.value}
                </span>
                <span className="text-[10px] text-slate-500 font-medium">
                  {stat.suffix}
                </span>
              </div>
              <p className="text-xs text-slate-500 pt-1">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Errors & Alerts */}
      {errorMessage && (
        <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-800 rounded-lg text-sm flex items-start gap-2 animate-pulse">
          <HelpCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-xs uppercase tracking-wide">Analysis Gateway Offline</p>
            <p>{errorMessage}</p>
          </div>
        </div>
      )}

      {apiIndicator && (
        <div className="p-4 bg-amber-50 border-l-4 border-amber-500 text-amber-800 rounded-lg text-xs flex items-center gap-2">
          <Cpu className="w-5 h-5 text-amber-500 flex-shrink-0" />
          <p>{apiIndicator}</p>
        </div>
      )}

      {/* Section split: presets vs upload */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left column: Profiles presets */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <h2 className="text-lg font-heading font-semibold text-slate-800 flex items-center gap-2">
              <UserSquare2 className="w-5 h-5 text-indigo-600" />
              1. Load Butwal Prototype Candidates
            </h2>
            <p className="text-xs text-slate-500">
              The Mayor's Office has compiled 3 real-world representative career transition scenarios. 
              Clicking any loads their underlying capability graph and learning maps instantly:
            </p>
          </div>

          <div className="space-y-4">
            {/* Template 1: Ramesh Thapa */}
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => handleLoadPreset('brick-kiln-pivot')}
              className={`w-full text-left p-5 rounded-xl border transition-all flex flex-col justify-between ${
                activeProfileId === 'brick-kiln-pivot'
                  ? 'border-indigo-600 bg-indigo-50/40 ring-1 ring-indigo-100'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex justify-between items-start w-full">
                <div>
                  <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded uppercase tracking-wider">
                    Heavy Industry to Solar Overseer
                  </span>
                  <h3 className="text-base font-bold text-slate-800 mt-1">Ramesh Thapa</h3>
                  <p className="text-xs text-slate-500">Supervisor, Butwal Brick Kiln Co.</p>
                </div>
                <Award className={`w-5 h-5 ${activeProfileId === 'brick-kiln-pivot' ? 'text-indigo-600' : 'text-slate-400'}`} />
              </div>
              <div className="border-t border-slate-100/80 mt-3 pt-3 w-full">
                <p className="text-xs text-slate-600 italic">
                  "Pivoting safety and logistical shifts coordination into microgrid panel assets."
                </p>
                <div className="flex items-center gap-2 text-[10px] text-slate-500 font-semibold mt-2">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Transferable strengths: Field Safety, Resourcing, Thermal dynamics</span>
                </div>
              </div>
            </motion.button>

            {/* Template 2: Srijana Adhikari */}
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => handleLoadPreset('agri-retail-pivot')}
              className={`w-full text-left p-5 rounded-xl border transition-all flex flex-col justify-between ${
                activeProfileId === 'agri-retail-pivot'
                  ? 'border-indigo-600 bg-indigo-50/40 ring-1 ring-indigo-100'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex justify-between items-start w-full">
                <div>
                  <span className="text-[10px] font-bold text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded uppercase tracking-wider">
                    Agrarian Ledger to Data Specialist
                  </span>
                  <h3 className="text-base font-bold text-slate-800 mt-1">Srijana Adhikari</h3>
                  <p className="text-xs text-slate-500">Cooperative Bookkeeper, Butwal Agro</p>
                </div>
                <Globe2 className={`w-5 h-5 ${activeProfileId === 'agri-retail-pivot' ? 'text-indigo-600' : 'text-slate-400'}`} />
              </div>
              <div className="border-t border-slate-100/80 mt-3 pt-3 w-full">
                <p className="text-xs text-slate-600 italic">
                  "Mapping seasonal crop billing structures perfectly into modern backend relational databases."
                </p>
                <div className="flex items-center gap-2 text-[10px] text-slate-500 font-semibold mt-2">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Transferable strengths: Financial accounting, subsidy logistics</span>
                </div>
              </div>
            </motion.button>

            {/* Template 3: Sunil Ghimire */}
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => handleLoadPreset('self-taught-tech-pivot')}
              className={`w-full text-left p-5 rounded-xl border transition-all flex flex-col justify-between ${
                activeProfileId === 'self-taught-tech-pivot'
                  ? 'border-indigo-600 bg-indigo-50/40 ring-1 ring-indigo-100'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex justify-between items-start w-full">
                <div>
                  <span className="text-[10px] font-bold text-teal-700 bg-teal-100 px-2 py-0.5 rounded uppercase tracking-wider">
                    Self-Taught to Certified Frontend
                  </span>
                  <h3 className="text-base font-bold text-slate-800 mt-1">Sunil Ghimire</h3>
                  <p className="text-xs text-slate-500">High School Graduate, Sukhanagar</p>
                </div>
                <Cpu className={`w-5 h-5 ${activeProfileId === 'self-taught-tech-pivot' ? 'text-teal-600' : 'text-slate-400'}`} />
              </div>
              <div className="border-t border-slate-100/80 mt-3 pt-3 w-full">
                <p className="text-xs text-slate-600 italic">
                  "Converting algorithmic hobby projects and git streams into calibrated commercial UI layouts."
                </p>
                <div className="flex items-center gap-2 text-[10px] text-slate-500 font-semibold mt-2">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Transferable strengths: Pure Javascript, Tailwind, Metacognitive pacing</span>
                </div>
              </div>
            </motion.button>
          </div>
        </div>

        {/* Right column: Form for Custom Resume Input */}
        <div className="lg:col-span-7">
          <form onSubmit={handleAnalyzeCustom} className="bg-white p-6 rounded-2xl border border-slate-200 space-y-5 h-full flex flex-col justify-between shadow-sm">
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-slate-800 font-heading font-semibold text-lg">
                  <FileText className="w-5 h-5 text-indigo-600" />
                  2. Deep Ingest Your Custom Resume / Portfolio
                </div>
                <p className="text-xs text-slate-500">
                  Submit any offline biography highlights, list your typical chores or traditional experience in Nepal, 
                  plus optional coding links. The parser strips credentials bias to highlight transferable cores.
                </p>
              </div>

              {/* Text Area */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600 block uppercase tracking-wide">
                  Resume Highlights & Core Backstory
                </label>
                <textarea
                  rows={6}
                  value={customResume}
                  onChange={(e) => setCustomResume(e.target.value)}
                  placeholder={`Example:
Name: Ram Chandra Prasad
Current work: Agricultural distributor at Rampur yard, Butwal. Over 8 years managed manual transport rosters, daily ledger records, and customer communications with seed wholesalers...
Academics: Grade XII Nepali board.`}
                  className="w-full text-sm p-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 font-sans leading-relaxed"
                />
              </div>

              {/* Grid selectors */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600 block uppercase tracking-wide">
                    Target Career Role
                  </label>
                  <select
                    value={targetCareer}
                    onChange={(e) => setTargetCareer(e.target.value)}
                    className="w-full text-xs p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 font-sans"
                  >
                    <option value="Solar Installation Supervisor">Solar Installation Supervisor / Clean-Tech</option>
                    <option value="Junior Frontend Developer">Junior Frontend Developer (React/UI)</option>
                    <option value="Business Operations Specialist">Business Operations Specialist & SQL analyst</option>
                    <option value="Digital Assistant & Spreadsheet Modeler">Digital Assistant & Spreadsheet Modeler</option>
                    <option value="Smart Agriculture Inventory Technician">Smart Agriculture Inventory Technician</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600 block uppercase tracking-wide">
                    GitHub Username (Optional)
                  </label>
                  <input
                    type="text"
                    value={githubUser}
                    onChange={(e) => setGithubUser(e.target.value)}
                    placeholder="e.g. ram_developer"
                    className="w-full text-xs p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 font-sans"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all ${
                  isLoading 
                    ? 'bg-indigo-400 cursor-not-allowed' 
                    : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-100'
                }`}
              >
                {isLoading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></span>
                    <span>Analysing Ecosystem Matrix...</span>
                  </>
                ) : (
                  <>
                    <Cpu className="w-4 h-4 text-white" />
                    <span>Run AI Skills Graph Mapping</span>
                  </>
                )}
              </motion.button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
