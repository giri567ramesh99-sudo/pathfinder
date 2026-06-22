import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  MapPin, 
  Calendar, 
  Award, 
  ShieldAlert, 
  ArrowRight, 
  FileText, 
  Clock, 
  Users, 
  Search,
  CheckCircle2,
  BookmarkCheck,
  Briefcase,
  AlertTriangle,
  ClipboardList
} from 'lucide-react';

interface GovVacancy {
  id: string;
  code: string;
  title: string;
  level: string; // e.g. "Officer Level 7th", "Assistant Level 5th"
  department: string;
  totalOpenings: number;
  salaryScale: string;
  publishDate: string;
  deadlineDate: string;
  examDate: string;
  minQualifications: string;
  recommendedPrepTrack: string;
  syllabiLinked: string;
}

const GOV_VACANCY_DATA: GovVacancy[] = [
  {
    id: "gov-vac-01",
    code: "BUT-MUNI-080/81-04",
    title: "Municipal Solar Infrastructure Supervisor",
    level: "Officer Level 7th (Technical)",
    department: "Department of Environment, Clean Energy & Water Systems",
    totalOpenings: 2,
    salaryScale: "NRs. 48,730 / month + Municipal Allowance",
    publishDate: "2026-06-15",
    deadlineDate: "2026-07-15",
    examDate: "2026-08-04",
    minQualifications: "Bachelor's Degree in Electrical or Renewable Energy Engineering, or CTEVT Level 3 Premium Electrical Supervisor Certification with 3 years field experience.",
    recommendedPrepTrack: "Photovoltaic Inverter & Microgrid Sync",
    syllabiLinked: "Municipal Infrastructure and Grid-Sync safety standards (Syllabus Section B-3)"
  },
  {
    id: "gov-vac-02",
    code: "BUT-MUNI-080/81-12",
    title: "Cooperative Data & Ledger Registrar",
    level: "Assistant Level 5th (Administrative)",
    department: "Municipal Agriculture Advisory Board & Cooperative Desk",
    totalOpenings: 5,
    salaryScale: "NRs. 37,990 / month",
    publishDate: "2026-06-18",
    deadlineDate: "2026-07-20",
    examDate: "2026-08-10",
    minQualifications: "Intermediate Level (+2) or Diploma in Computer Application / Commerce, with high proficiency in spreadsheets and relational ledger storage controls.",
    recommendedPrepTrack: "PostgreSQL Database Data-Bookkeeping",
    syllabiLinked: "Data Entry & Database Organization Fundamentals (Section A-2)"
  },
  {
    id: "gov-vac-03",
    code: "BUT-MUNI-080/81-22",
    title: "Greenhouse Technology Technical Assistant (JT/JTA)",
    level: "Assistant Level 4th (Technical)",
    department: "Department of Agriculture and Horticulture Innovation",
    totalOpenings: 4,
    salaryScale: "NRs. 34,730 / month",
    publishDate: "2026-06-10",
    deadlineDate: "2026-07-10",
    examDate: "2026-07-30",
    minQualifications: "TSLC in Agriculture (Plant Science) from CTEVT or equivalent certification, with demonstrated coursework in moisture electronics or hydroponics operations.",
    recommendedPrepTrack: "Agri-Tech Soil Moisture IoT Assembly",
    syllabiLinked: "Greenhouse Telemetry and Irrigation Automatons (Section D-1)"
  },
  {
    id: "gov-vac-04",
    code: "BUT-MUNI-080/81-09",
    title: "Junior Software Developer (Citizen Portal)",
    level: "Officer Level 6th (Technical)",
    department: "Information Technology and Smart City Center",
    totalOpenings: 3,
    salaryScale: "NRs. 43,680 / month",
    publishDate: "2026-06-20",
    deadlineDate: "2026-07-25",
    examDate: "2026-08-18",
    minQualifications: "Bachelor's Degree in Computer Engineering / CSIT / BCA or direct CTEVT Advanced Software Craftsmanship recognition.",
    recommendedPrepTrack: "React & Modern UI Development",
    syllabiLinked: "Stateful Client Application Systems and API Orchestration (Section E-2)"
  }
];

export const GovVacanciesView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<'All' | 'Technical' | 'Administrative'>('All');
  const [selectedVacancy, setSelectedVacancy] = useState<GovVacancy | null>(GOV_VACANCY_DATA[0]);
  const [appliedVacancyIds, setAppliedVacancyIds] = useState<string[]>([]);
  const [alertMessage, setAlertMessage] = useState<string>('');

  const filteredGovJobs = GOV_VACANCY_DATA.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.minQualifications.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = activeFilter === 'All' || 
                          (activeFilter === 'Technical' && job.level.includes('Technical')) ||
                          (activeFilter === 'Administrative' && job.level.includes('Administrative'));

    return matchesSearch && matchesFilter;
  });

  const handleApplyLockSewa = (vacancy: GovVacancy) => {
    if (appliedVacancyIds.includes(vacancy.id)) return;

    setAppliedVacancyIds(prev => [...prev, vacancy.id]);
    setAlertMessage(`Application Logged! Your Skills-First Retraining Score and Lok Sewa Pre-requisites have been securely uploaded to the Municipal Service Commission under Portal Token: LOKSEWA-${vacancy.code}-${Math.floor(Math.random() * 90000) + 10000}. Check your Ward Office calendar for experimental center bookings.`);
    
    setTimeout(() => {
      setAlertMessage('');
    }, 6000);
  };

  return (
    <div className="space-y-8 animate-fadeIn" id="gov-vacancies-root">
      
      {/* Banner Intro */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full text-[10px] font-extrabold text-indigo-700 tracking-wider uppercase font-mono">
            <Building2 className="w-3.5 h-3.5 text-indigo-600" />
            Butwal Public Service Registry
          </div>
          <h1 className="text-2xl md:text-3xl font-heading font-extrabold text-slate-800 tracking-tight">
            Government Vacancies & Municipal Jobs
          </h1>
          <p className="text-sm text-slate-500 leading-relaxed font-sans">
            Explore official public service positions, Lok Sewa state examinations, and technical municipal openings. Align your CTEVT certification and prepare with our dedicated municipal training courses.
          </p>
        </div>

        {/* Info stats block */}
        <div className="flex gap-4 w-full md:w-auto">
          <div className="bg-slate-50 border border-slate-200 px-5 py-3 rounded-2xl text-center flex-1 md:flex-none">
            <span className="text-[10px] font-mono text-slate-400 block uppercase">MUNICIPAL OPENINGS</span>
            <span className="text-xl font-mono font-black text-slate-800">{GOV_VACANCY_DATA.length} Posts</span>
          </div>
          <div className="bg-amber-50 border border-amber-100 px-5 py-3 rounded-2xl text-center flex-1 md:flex-none">
            <span className="text-[10px] font-mono text-amber-600 font-bold block uppercase">MY SUBMISSIONS</span>
            <span className="text-xl font-mono font-black text-amber-700">{appliedVacancyIds.length} Submitted</span>
          </div>
        </div>
      </div>

      {/* Primary Interaction Board */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: List vacancies with category toggles */}
        <div className="lg:col-span-5 space-y-4">
          
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            {/* Search inputs */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search Lok-Sewa codes, titles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full text-xs pl-10 pr-4 py-3.5 rounded-xl border border-slate-200 outline-none focus:border-indigo-600 bg-slate-50/50"
              />
            </div>

            {/* Quick Filter buttons */}
            <div className="flex gap-1.5">
              {['All', 'Technical', 'Administrative'].map(filt => (
                <button
                  key={filt}
                  onClick={() => setActiveFilter(filt as any)}
                  className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition ${
                    activeFilter === filt
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {filt} Division
                </button>
              ))}
            </div>
          </div>

          {/* Scrolling items list */}
          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
            {filteredGovJobs.length > 0 ? (
              filteredGovJobs.map(job => {
                const isActive = selectedVacancy?.id === job.id;
                const isApplied = appliedVacancyIds.includes(job.id);

                return (
                  <div
                    key={job.id}
                    onClick={() => setSelectedVacancy(job)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden ${
                      isActive 
                        ? 'bg-white border-indigo-600 shadow-md shadow-indigo-100/50 scale-[1.01]' 
                        : 'bg-white border-slate-200 hover:border-slate-350'
                    }`}
                  >
                    {isApplied && (
                      <span className="absolute top-0 right-0 bg-emerald-500 text-white text-[8px] font-mono font-black uppercase px-2.5 py-0.5 rounded-bl-xl flex items-center gap-1 shadow-sm">
                        <CheckCircle2 className="w-2.5 h-2.5" />
                        Aayog Registered
                      </span>
                    )}

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-mono text-slate-400 uppercase font-bold">
                          {job.code}
                        </span>
                        <span className="text-[10px] text-indigo-600 font-mono font-bold">
                          {job.level.split(' (')[0]}
                        </span>
                      </div>

                      <h3 className="text-xs md:text-sm font-extrabold text-slate-800 leading-snug">
                        {job.title}
                      </h3>

                      <div className="flex items-center justify-between pt-1 border-t border-slate-50 text-[10px] text-slate-400 font-mono">
                        <span>{job.department.split(' & ')[0]}</span>
                        <span className="text-red-500 font-bold">{job.deadlineDate}</span>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="p-8 text-center bg-white border border-dashed border-slate-200 rounded-2xl text-slate-400 text-xs">
                No official government positions currently match your search.
              </div>
            )}
          </div>

        </div>

        {/* Right Column: In-depth Job Detail & Syllabus Link (7 columns) */}
        <div className="lg:col-span-7">
          {selectedVacancy ? (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between h-full min-h-[500px]">
              
              <div className="p-6 md:p-8 space-y-6">
                
                {/* Visual Code metadata */}
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-[9px] font-mono tracking-wider font-extrabold uppercase bg-slate-100 text-slate-600 border border-slate-200 px-3 py-1 rounded-full">
                    Official Code: {selectedVacancy.code}
                  </span>

                  <span className="text-xs font-black text-rose-500 font-mono bg-rose-50 border border-rose-100 px-3 py-1 rounded-full flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    Deadline: {selectedVacancy.deadlineDate}
                  </span>
                </div>

                {/* Main Titles */}
                <div className="space-y-1.5 font-sans">
                  <h2 className="text-lg md:text-xl font-bold tracking-tight text-slate-850 leading-snug">
                    {selectedVacancy.title}
                  </h2>
                  <p className="text-xs font-extrabold text-indigo-600 font-mono uppercase tracking-wide">
                    {selectedVacancy.department}
                  </p>
                </div>

                {/* Essential Parameters Bento block */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 font-mono">
                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-0.5">
                    <span className="text-[9px] text-slate-400 block uppercase">GRADE DIVISION</span>
                    <span className="text-xs font-black text-slate-700 block">{selectedVacancy.level}</span>
                  </div>
                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-0.5">
                    <span className="text-[9px] text-slate-400 block uppercase">SALARY BASE</span>
                    <span className="text-xs font-black text-emerald-600 block">{selectedVacancy.salaryScale}</span>
                  </div>
                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-0.5">
                    <span className="text-[9px] text-slate-400 block uppercase">TOTAL POST SEATS</span>
                    <span className="text-xs font-black text-slate-700 block">{selectedVacancy.totalOpenings} Positions</span>
                  </div>
                </div>

                {/* Exam notice timelines */}
                <div className="p-4 bg-indigo-50/50 border border-indigo-100/60 rounded-xl flex items-center gap-3.5">
                  <Calendar className="w-5 h-5 text-indigo-600 flex-shrink-0" />
                  <div className="space-y-0.5 font-sans">
                    <span className="text-[9px] uppercase font-bold text-indigo-600 tracking-wider block">Official Written & Interview Examinations:</span>
                    <p className="text-xs text-slate-700 font-black">
                      Exam is officially scheduled on: <span className="font-mono text-indigo-800">{selectedVacancy.examDate}</span>
                    </p>
                  </div>
                </div>

                {/* Hard Minimum Qualifications check */}
                <div className="space-y-2 font-sans">
                  <h4 className="text-xs uppercase font-extrabold text-slate-400 tracking-wider font-mono">Minimum Required Qualifications</h4>
                  <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
                    {selectedVacancy.minQualifications}
                  </p>
                </div>

                {/* Pre-prep course suggestion */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 font-sans">
                    <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider font-mono flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-indigo-600" />
                      Recommended Preparation Skill
                    </span>
                    <p className="text-xs font-bold text-indigo-600 font-mono">
                      {selectedVacancy.recommendedPrepTrack}
                    </p>
                    <p className="text-[10px] text-slate-500 leading-normal">
                      Earn Retraining points in this course to pass the active municipal prerequisite review.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 font-sans">
                    <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider font-mono flex items-center gap-1">
                      <ClipboardList className="w-3.5 h-3.5 text-indigo-600" />
                      Linked Syllabus Blueprint
                    </span>
                    <p className="text-xs font-bold text-slate-700 font-mono">
                      {selectedVacancy.syllabiLinked.split(' (')[0]}
                    </p>
                    <p className="text-[10px] text-slate-500 leading-normal">
                      Includes the {selectedVacancy.syllabiLinked.split(' (')[1] || "general exam papers."}
                    </p>
                  </div>
                </div>

              </div>

              {/* Apply / locks sewa register panel */}
              <div className="p-6 bg-slate-50/50 border-t border-slate-100 space-y-4">
                
                <AnimatePresence>
                  {alertMessage && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 rounded-xl text-xs bg-emerald-50 border border-emerald-200 text-emerald-800 font-sans leading-relaxed"
                    >
                      {alertMessage}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-2 max-w-sm">
                    <div className="w-8 h-8 rounded-full bg-indigo-100/80 flex items-center justify-center text-indigo-700 flex-shrink-0">
                      <BookmarkCheck className="w-4 h-4" />
                    </div>
                    <p className="text-[10px] text-slate-500 shrink font-sans leading-snug">
                      Authorized by the Civil Service Commission (Butwal Sub-Metropolis Secretariat). Submitting transfers active-learning credentials instantly.
                    </p>
                  </div>

                  <button
                    onClick={() => handleApplyLockSewa(selectedVacancy)}
                    disabled={appliedVacancyIds.includes(selectedVacancy.id)}
                    className={`px-6 py-3 rounded-xl text-xs font-bold transition-all flex items-center gap-2 flex-shrink-0 cursor-pointer ${
                      appliedVacancyIds.includes(selectedVacancy.id)
                        ? 'bg-slate-200 text-slate-400 border border-slate-350 cursor-not-allowed'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-100'
                    }`}
                  >
                    {appliedVacancyIds.includes(selectedVacancy.id) ? 'Registered (Exam Token Dispatched)' : 'Register for Lok Sewa Exam'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </div>
          ) : (
            <div className="h-full bg-slate-50 border border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center p-8 text-slate-500 text-center min-h-[500px]">
              <Briefcase className="w-12 h-12 text-slate-400" />
              <div className="space-y-1 mt-2">
                <h4 className="text-sm font-bold text-slate-700">No Job Selected</h4>
                <p className="text-xs text-slate-400 leading-snug max-w-xs mx-auto font-sans">
                  Select any active government vacancy file to inspect administrative department info, exam schedules, salary baselines, and certified qualifications.
                </p>
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Anytime for Nepal newly framework warning banner */}
      <div className="p-5 bg-slate-900 border border-slate-800 text-white rounded-2xl flex items-start gap-4 shadow">
        <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs">
          <strong className="text-amber-400 font-bold block tracking-tight">Important Lok Sewa Advisory & Subsidized Materials</strong>
          <p className="text-slate-400 font-sans leading-relaxed text-[11px]">
            In solidarity with the Anytime for Nepal newly framework model of dynamic transition counseling, unplaced citizens preparing for these technical public exams receive a 100% municipal textbook subsidy and paid study stipends at their local Ward office. Physical study material kits can be picked up immediately by presenting your successful registration token at the Butwal Sub-Metropolis IT Desk.
          </p>
        </div>
      </div>

    </div>
  );
};
