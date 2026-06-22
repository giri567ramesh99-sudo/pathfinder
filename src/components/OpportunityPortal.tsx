import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, 
  Sparkles, 
  CheckCircle2, 
  MapPin, 
  Clock, 
  DollarSign, 
  ChevronRight, 
  FileText, 
  BookOpen, 
  Calendar, 
  ArrowRight,
  TrendingUp,
  Cpu,
  BookmarkCheck,
  Building,
  UserCheck
} from 'lucide-react';

interface GigItem {
  id: string;
  title: string;
  type: 'Internship' | 'Part-Time' | 'Practical Project';
  provider: string;
  duration: string;
  compensation: string;
  location: string;
  essentialSkill: string;
  description: string;
  deliverables: string[];
}

const OPPORTUNITY_DATABASE: GigItem[] = [
  {
    id: "coop-intern-1",
    title: "Eco-cooperative Solar Grid Intern",
    type: "Internship",
    provider: "Butwal Clean Power Cooperative",
    duration: "12 Weeks (Full stipend covered)",
    compensation: "NRs. 15,000 / month stipend",
    location: "Ward-11 Solar Farm Compound, Butwal",
    essentialSkill: "Photovoltaic Inverter & Microgrid Sync",
    description: "Work directly alongside certified electrical technicians maintaining the newly deployed solar tube-well grids. Ideal for learners transitioning out of brick-kilns or manual labor fields.",
    deliverables: [
      "Conduct daily low-voltage inverter connectivity diagnostics.",
      "Calibrate charging logs for the cooperative battery bank arrays.",
      "Assist in ground-wire earthing setups for farming pipelines."
    ]
  },
  {
    id: "agri-iot-project",
    title: "Greenhouse Soil Telemetry Deployment",
    type: "Practical Project",
    provider: "CTEVT Butwal Agri-Tech Sandbox",
    duration: "Self-Paced (Est. 20 Hours)",
    compensation: "Earn +250 NEA Study Points & Certificate",
    location: "Remote with local lab checkout",
    essentialSkill: "Agri-Tech Soil Moisture IoT Assembly",
    description: "Hands-on project using a provided Arduino starter kit. Construct a local capacitive telemetry sensor to monitor lettuce and cabbage greenhouses.",
    deliverables: [
      "Calibrate capacitive values for wet, damp, and parched silt types.",
      "Publish an automated irrigation trigger signal using mock sensor serial outputs.",
      "Document the simple wire schematics for cooperative review."
    ]
  },
  {
    id: "bookkeeping-gig",
    title: "Part-time Digital Cooperative Bookkeeper",
    type: "Part-Time",
    provider: "Lumbini Agro-Wholesale Federation",
    duration: "Flexible (3 Hours / Day)",
    compensation: "NRs. 18,500 / month",
    location: "Butwal Sub-Metropolitan Market Yard",
    essentialSkill: "PostgreSQL Database Data-Bookkeeping",
    description: "Help localized grain dealers and vegetable wholesale co-ops transition their daily sales reports from paper registers into structured digital tables.",
    deliverables: [
      "Log over 40 wholesale transactions daily with zero double-entry errors.",
      "Translate offline customer credit logs into consolidated CSV database spreads.",
      "Present simple balance-sheets to the cooperative management weekly."
    ]
  },
  {
    id: "web-dev-intern",
    title: "Butwal Municipality Portal Assistant",
    type: "Internship",
    provider: "Municipal Information & Communication Desk",
    duration: "4 Months (Transition path priority)",
    compensation: "NRs. 12,000 stipend + Ward recommendation letter",
    location: "Butwal City Hall Office, Ward 4",
    essentialSkill: "React & Modern UI Development",
    description: "Assist our regional web coordination team in designing local services dashboards, feedback modules, and citizen resource listings.",
    deliverables: [
      "Build modular functional UI components using custom CSS and Tailwind grids.",
      "Resolve accessibility contrasts on public-facing directory panels.",
      "Support standard API request caching and responsive dashboard layouts."
    ]
  },
  {
    id: "solar-assembly-project",
    title: "Off-Grid Battery Box Micro-Assembly",
    type: "Practical Project",
    provider: "Butwal Solar Innovation Hub",
    duration: "Est. 15 Hours",
    compensation: "+200 NEA Study Points & Lab Badge",
    location: "Clean Energy Laboratory, Butwal CTEVT Centre",
    essentialSkill: "Photovoltaic Inverter & Microgrid Sync",
    description: "Practice micro-soldering and lithium-ion cells configuration inside a safety-shielded laboratory room.",
    deliverables: [
      "Wire clean parallel battery bridges using standard copper bars.",
      "Affix safe multi-fuse boards on experimental smart emergency lighting boxes.",
      "Run safety test loops verifying over-charge fuse cutoff works instantly."
    ]
  }
];

export const OpportunityPortal: React.FC = () => {
  const [selectedType, setSelectedType] = useState<'All' | 'Internship' | 'Part-Time' | 'Practical Project'>('All');
  const [activeOpportunity, setActiveOpportunity] = useState<GigItem | null>(OPPORTUNITY_DATABASE[0]);
  const [hasAppliedList, setHasAppliedList] = useState<string[]>([]);
  const [applicationSuccessMsg, setApplicationSuccessMsg] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Filtering opportunities
  const filteredGigs = OPPORTUNITY_DATABASE.filter(gig => {
    const matchesTab = selectedType === 'All' || gig.type === selectedType;
    const matchesSearch = gig.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          gig.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          gig.essentialSkill.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleApply = (id: string, title: string) => {
    if (hasAppliedList.includes(id)) return;
    
    // Simulate application dispatch to municipal labor registry
    setHasAppliedList(prev => [...prev, id]);
    setApplicationSuccessMsg(`Success! Your skills-first profile and certified active training logs have been securely dispatched. We have logged your request under tracking ID: NEA-${Math.floor(Math.random() * 90000) + 10000}.`);
    
    setTimeout(() => {
      setApplicationSuccessMsg('');
    }, 6000);
  };

  return (
    <div className="space-y-8 animate-fadeIn" id="opportunity-portal-root">
      
      {/* Dynamic Header Badge Banner */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full text-[10px] font-extrabold text-emerald-800 tracking-wider uppercase font-mono">
            <BookmarkCheck className="w-3.5 h-3.5 text-emerald-600" />
            Butwal Active Placement Sector
          </div>
          <h1 className="text-2xl md:text-3xl font-heading font-extrabold text-slate-800 tracking-tight">
            Internships, Gigs & Practical Laboratories
          </h1>
          <p className="text-sm text-slate-500 leading-relaxed font-sans">
            Bridge your growing knowledge with direct municipal internship stipends, verified part-time jobs, or hands-on projects designed to certify your future occupational transitions in Rupandehi.
          </p>
        </div>

        {/* Informative Stats Card block */}
        <div className="flex gap-4">
          <div className="bg-slate-50 border border-slate-200 px-4 py-3 rounded-2xl text-center">
            <span className="text-[10px] font-mono text-slate-400 block uppercase">ACTIVE SECTOR GIGS</span>
            <span className="text-xl font-mono font-black text-slate-800">{OPPORTUNITY_DATABASE.length} Available</span>
          </div>
          <div className="bg-indigo-50 border border-indigo-100 px-4 py-3 rounded-2xl text-center">
            <span className="text-[10px] font-mono text-indigo-500 block uppercase font-bold">MY PIPELINE</span>
            <span className="text-xl font-mono font-black text-indigo-700">{hasAppliedList.length} Applied</span>
          </div>
        </div>
      </div>

      {/* Main interactive grid section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: OPPORTUNITIES SEARCH & DIRECTORY (5 columns) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Sub-search or category filter tabs */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            
            {/* Native text filter input */}
            <input
              type="text"
              placeholder="Search opportunities (e.g. Solar, Bookkeeping)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs p-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-600 bg-slate-50/50"
            />

            {/* Quick tab filters */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {['All', 'Internship', 'Part-Time', 'Practical Project'].map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type as any)}
                  className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition ${
                    selectedType === type
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-slate-50 text-slate-500 hover:bg-slate-100 text-slate-700 border border-slate-200'
                  }`}
                >
                  {type === 'Part-Time' ? 'Part-Time Jobs' : type === 'Practical Project' ? 'Learning Tasks' : type}
                </button>
              ))}
            </div>
          </div>

          {/* Directory Listings cards list */}
          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
            {filteredGigs.length > 0 ? (
              filteredGigs.map((gig) => {
                const isActive = activeOpportunity?.id === gig.id;
                const isApplied = hasAppliedList.includes(gig.id);

                return (
                  <div
                    key={gig.id}
                    onClick={() => setActiveOpportunity(gig)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden ${
                      isActive 
                        ? 'bg-white border-indigo-600 shadow-md shadow-indigo-100/50 scale-[1.01]' 
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {/* Tiny applied green corner ribbon */}
                    {isApplied && (
                      <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[8px] font-mono font-black uppercase px-2.5 py-0.5 rounded-bl-xl flex items-center gap-1">
                        <CheckCircle2 className="w-2.5 h-2.5" />
                        Requested
                      </div>
                    )}

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className={`text-[9px] font-mono uppercase font-black px-2 py-0.5 rounded ${
                          gig.type === 'Internship'
                            ? 'bg-indigo-50 text-indigo-700 border border-indigo-100'
                            : gig.type === 'Part-Time'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-105'
                              : 'bg-amber-50 text-amber-700 border border-amber-105'
                        }`}>
                          {gig.type}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          {gig.duration.split(' (')[0].substring(0, 12)}
                        </span>
                      </div>

                      <h3 className="text-xs md:text-sm font-extrabold text-slate-800 leading-snug">
                        {gig.title}
                      </h3>

                      <div className="flex items-center justify-between pt-1 border-t border-slate-50">
                        <span className="text-[10px] text-slate-500 font-medium font-mono">
                          {gig.provider.substring(0, 24)}...
                        </span>
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="p-8 text-center bg-white border border-dashed border-slate-200 rounded-2xl text-slate-400 text-xs">
                No verified local opportunities match your current filters.
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: ACTIVE OPPORTUNITY EXPAND DETAIL VIEW (7 columns) */}
        <div className="lg:col-span-7">
          {activeOpportunity ? (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between h-full min-h-[500px]">
              
              {/* Header card info */}
              <div className="p-6 md:p-8 space-y-6 border-b border-slate-100">
                
                {/* Visual badges and actions */}
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-mono uppercase font-black px-2.5 py-1 rounded-full ${
                      activeOpportunity.type === 'Internship'
                        ? 'bg-indigo-50 text-indigo-700 border border-indigo-150'
                        : activeOpportunity.type === 'Part-Time'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-150'
                          : 'bg-amber-50 text-amber-700 border border-amber-150'
                    }`}>
                      {activeOpportunity.type}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-full flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-red-500" />
                      {activeOpportunity.location.split(',')[0]}
                    </span>
                  </div>

                  <span className="text-xs font-bold text-slate-800 font-mono flex items-center gap-1">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                    {activeOpportunity.compensation}
                  </span>
                </div>

                {/* Primary titles */}
                <div className="space-y-1.5 font-sans">
                  <h2 className="text-lg md:text-xl font-bold tracking-tight text-slate-800 leading-snug">
                    {activeOpportunity.title}
                  </h2>
                  <p className="text-xs font-bold text-slate-500 flex items-center gap-1.5 font-mono">
                    <Building className="w-4 h-4 text-slate-400" />
                    Sponsor: <span className="text-indigo-600 uppercase tracking-wide">{activeOpportunity.provider}</span>
                  </p>
                </div>

                {/* Requirements / Linked Core Skill tag */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-[9px] uppercase font-bold text-indigo-700 block font-mono">Target Platform Capability Required:</span>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-700 flex-shrink-0">
                      <Cpu className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs font-black text-slate-700 font-mono">{activeOpportunity.essentialSkill}</span>
                  </div>
                </div>

                {/* Sector long description */}
                <div className="space-y-1.5 font-sans">
                  <h4 className="text-xs uppercase font-bold text-slate-400 font-mono tracking-wider">Opportunity Description & Scope</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {activeOpportunity.description}
                  </p>
                </div>

                {/* Project key activities / deliverables list */}
                <div className="space-y-3 bg-indigo-50/20 p-5 rounded-2xl border border-indigo-100/50">
                  <h4 className="text-xs uppercase font-bold text-indigo-900 font-mono tracking-wider flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-indigo-800" />
                    Expected Program Tasks / Deliverables:
                  </h4>
                  <ul className="space-y-2.5 font-sans">
                    {activeOpportunity.deliverables.map((del, idx) => (
                      <li key={idx} className="flex gap-2.5 items-start text-xs text-slate-700 leading-relaxed">
                        <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center justify-center text-[10px] font-mono flex-shrink-0 mt-0.5 font-black">
                          {idx + 1}
                        </span>
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Form trigger submission panel */}
              <div className="p-6 bg-slate-50/50 border-t border-slate-100 space-y-4">
                
                {/* Dynamically notify users of successful platform application */}
                <AnimatePresence>
                  {applicationSuccessMsg && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 rounded-xl text-xs bg-emerald-50 border border-emerald-200 text-emerald-800 font-sans leading-relaxed"
                    >
                      {applicationSuccessMsg}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-2 max-w-sm">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 flex-shrink-0">
                      <UserCheck className="w-4 h-4" />
                    </div>
                    <p className="text-[11px] text-slate-500 shrink font-sans leading-relaxed">
                      This application automatically includes your completed Retraining track credentials & platform performance metrics.
                    </p>
                  </div>

                  <button
                    onClick={() => handleApply(activeOpportunity.id, activeOpportunity.title)}
                    disabled={hasAppliedList.includes(activeOpportunity.id)}
                    className={`px-6 py-3 rounded-xl text-xs font-bold font-sans transition-all flex items-center gap-2 flex-shrink-0 cursor-pointer ${
                      hasAppliedList.includes(activeOpportunity.id)
                        ? 'bg-slate-200 text-slate-400 border border-slate-350 cursor-not-allowed'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-100'
                    }`}
                  >
                    {hasAppliedList.includes(activeOpportunity.id) ? 'Application Under Evaluation' : 'Confirm Skill-First Application'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </div>
          ) : (
            <div className="h-full bg-slate-50 border border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center p-8 text-slate-500 text-center min-h-[500px]">
              <Briefcase className="w-12 h-12 text-slate-400" />
              <div className="space-y-1 mt-2">
                <h4 className="text-sm font-bold text-slate-700">No Selected Target</h4>
                <p className="text-xs text-slate-400 leading-snug max-w-xs mx-auto font-sans">
                  Select any active internship, part-time path, or learning task from the left directory column to inspect active compensation and program requirements.
                </p>
              </div>
            </div>
          )}
        </div>

      </div>

      {/* FOOT INFO: Anytime for Nepal newly Active Labor info card */}
      <div className="p-6 bg-slate-900 border border-slate-850 rounded-2xl text-slate-300 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-8 space-y-1.5 font-sans justify-between">
          <span className="text-[10px] text-emerald-400 uppercase tracking-widest block font-mono font-extrabold">Active Placement Security</span>
          <h4 className="text-sm font-bold text-white leading-snug">Want direct placement support or additional material subsidies?</h4>
          <p className="text-xs text-slate-400 leading-relaxed font-sans">
            Under Anytime for Nepal's newly dynamic active labor framework, citizens undergoing skill-transition are guaranteed physical CTEVT workshop vouchers and prioritized placements. Register at your regional Sub-Metropolitan Ward office with your platform tracking ID.
          </p>
        </div>
        <div className="md:col-span-4 flex justify-end">
          <div className="p-4 bg-slate-950/40 rounded-xl border border-slate-800 text-center space-y-1 font-mono w-full md:w-auto">
            <span className="text-[9px] uppercase font-bold text-slate-500 block">BUTWAL LAB COORDINATOR</span>
            <span className="text-xs font-bold text-slate-200 block">Butwal-04, Rupandehi</span>
            <span className="text-[10px] text-indigo-400 block font-bold">Hotline: +977-71-540xxx</span>
          </div>
        </div>
      </div>

    </div>
  );
};
