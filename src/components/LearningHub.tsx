import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Award, 
  Sparkles, 
  Lightbulb, 
  ArrowRight, 
  GraduationCap, 
  CheckCircle2, 
  XCircle, 
  Compass, 
  HelpCircle, 
  Send, 
  RefreshCw,
  TrendingUp,
  Cpu,
  Building2,
  Users,
  Globe,
  Wrench,
  ShieldAlert,
  Quote,
  Briefcase,
  MessageSquare,
  Plus
} from 'lucide-react';
import { useLanguage } from '../LanguageContext';

interface LessonQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface InteractiveSkill {
  id: string;
  name: string;
  description: string;
  ctevtCategory: string;
  hoursToMaster: number;
  demandTag: 'Critical' | 'High' | 'Rising';
  quizzes: LessonQuiz[];
}

const PRESET_TRACKS: InteractiveSkill[] = [
  {
    id: "solar-operations",
    name: "Photovoltaic Inverter & Microgrid Sync",
    description: "Align heavy labor background to modern solar panel assembly, inverter cabling, and safety meters under Nepali National Grid guidelines.",
    ctevtCategory: "Electrical & Clean Energy Systems",
    hoursToMaster: 45,
    demandTag: "Critical",
    quizzes: [
      {
        question: "Which component in a Butwal household solar setup converts direct-current (DC) power from panels into clean grid-sync alternating-current (AC) power?",
        options: [
          "Solar Charge Controller",
          "Power Inverter (PV Inverter)",
          "Step-down Transformer"
        ],
        correctIndex: 1,
        explanation: "The PV Inverter takes raw DC current produced by solar cells and synchronizes it into standardized 220V AC household electricity compatible with Nepal Electricity Authority (NEA) guidelines."
      },
      {
        question: "When measuring solar microgrid battery connections, which instrument must be positioned in parallel to measure correct voltage output?",
        options: [
          "Ammeter",
          "Multimeter/Voltmeter",
          "Ohm-meter"
        ],
        correctIndex: 1,
        explanation: "To measure voltage without stopping current flow or causing a short circuit, a Voltmeter is always connected in parallel across the electrical circuit nodes."
      }
    ]
  },
  {
    id: "digital-bookkeeping",
    name: "PostgreSQL Database Data-Bookkeeping",
    description: "Transition paper-based ledgers and crop cooperative records into structured, digital spreadsheet databases and relational queries.",
    ctevtCategory: "Business Tech & Data Analytics",
    hoursToMaster: 35,
    demandTag: "High",
    quizzes: [
      {
        question: "To combine customer contact cards with their respective sales ledgers in PostgreSQL, which standard SQL join statement is preferred?",
        options: [
          "SELECT INNER JOIN",
          "CONCAT TABLES",
          "SPREAD SHEET MATCH"
        ],
        correctIndex: 0,
        explanation: "An INNER JOIN matches records from two relational tables based on a shared candidate or primary key (like client_id)."
      },
      {
        question: "Which of these database practices ensures financial transactions are protected from accidental double-entry or network failures during saving?",
        options: [
          "ACID Transaction Isolation",
          "Table Indexing",
          "Global File Cache Storage"
        ],
        correctIndex: 0,
        explanation: "ACID properties (Atomicity, Consistency, Isolation, Durability) guarantee that database operations are processed completely or rolled back entirely if a failure occurs."
      }
    ]
  },
  {
    id: "web-development",
    name: "React & Modern UI Development",
    description: "Learn client-side functional programming to construct pristine web dashboards, local application portals, and reactive municipal grids.",
    ctevtCategory: "Computer Software & ICT",
    hoursToMaster: 60,
    demandTag: "High",
    quizzes: [
      {
        question: "Which React state hook is optimized to pull and store regional marketplace opportunities on initial component load?",
        options: [
          "useMemo Hook",
          "useEffect Hook combined with useState",
          "useStoreContext Hook"
        ],
        correctIndex: 1,
        explanation: "The useEffect Hook executes fetching side-effects instantly when a view mounts, storing raw results into a useState hook state to cause visual interface updates."
      },
      {
        question: "In standard Tailwind CSS, what prefix do you apply to a class to make it responsive on spacious desktop screens?",
        options: [
          "desktop:",
          "md: or lg:",
          "sm:max-w"
        ],
        correctIndex: 1,
        explanation: "Tailwind uses mobile-first media queries. Small displays use base styles while larger layouts are declared cleanly using 'md:' or 'lg:' prefixes."
      }
    ]
  },
  {
    id: "smart-farming-iot",
    name: "Agri-Tech Soil Moisture IoT Assembly",
    description: "Build soil-sensor arrays utilizing microcontrollers to automate water pumps and optimize fertilizer dispatch in Rupandehi greenhouses.",
    ctevtCategory: "Smart Agriculture & IoT",
    hoursToMaster: 50,
    demandTag: "Rising",
    quizzes: [
      {
        question: "Which sensor is specifically designed to measure water density surrounding target plant crops without damaging soil columns?",
        options: [
          "Thermocouple",
          "Capacitive Soil Moisture Sensor",
          "Barometric Air Scroller"
        ],
        correctIndex: 1,
        explanation: "Capacitive sensors are highly resistant to rust and soil corrosion, delivering stable voltage readings linked directly to regional soil saturation percentages."
      }
    ]
  }
];

export interface SuccessStory {
  id: string;
  name: string;
  neName: string;
  former: string;
  neFormer: string;
  newRole: string;
  neNewRole: string;
  avatarBg: string;
  initials: string;
  quote: string;
  neQuote: string;
  badge: string;
  neBadge: string;
  duration: string;
  neDuration: string;
}

const DEFAULT_SUCCESS_STORIES: SuccessStory[] = [
  {
    id: "story-1",
    name: "Rabin Thapa",
    neName: "रबिन थापा",
    former: "Former Brick Kiln Loader",
    neFormer: "भूतपूर्व इट्टा भट्टा कामदार",
    newRole: "E-Mobility Fleet Coordinator",
    neNewRole: "ई-मोबिलिटी फ्लिट संयोजक",
    avatarBg: "bg-emerald-500",
    initials: "RT",
    quote: "Pathfinders recognized my manual coordination skills. Marked solar-operations as mastered, and got selected immediately for Butwal's new green electric fleet system.",
    neQuote: "पाथफाइन्डर्सले मेरो म्यानुअल समन्वय क्षमतालाई चिन्यो। सौर्य सञ्चालन सीपलाई 'मास्टर' गरेपछि बुटवलको नयाँ हरित विद्युतीय यातायात प्रणालीमा तुरुन्तै छनोट भएँ।",
    badge: "Eco-Grid Pioneer",
    neBadge: "हरित ग्रिड अग्रगामी",
    duration: "3 Months",
    neDuration: "३ महिना"
  },
  {
    id: "story-2",
    name: "Sarita Shrestha",
    neName: "सरिता श्रेष्ठ",
    former: "Rural Grocery Shop Keeper",
    neFormer: "ग्रामीण किराना पसल सञ्चालक",
    newRole: "FinTech Inventory Assistant",
    neNewRole: "फिनटेक इन्भेन्टरी सहायक",
    avatarBg: "bg-indigo-500",
    initials: "SS",
    quote: "Transitioning to a digital workspace felt impossible. But the localized bookkeeping module on Pathfinders broke everything down simply, with zero jargon.",
    neQuote: "डिजिटल कार्यस्थलमा जानु असम्भव जस्तै लाग्थ्यो। तर पाथफाइन्डर्सको स्थानीय बुककिपिङ मोड्युलले सबै कुरा सिम्पल रूपमा सिकाएकाले मलाई सहज भयो।",
    badge: "Digital Architect",
    neBadge: "डिजिटल वित्तीय वास्तुकार",
    duration: "2 Months",
    neDuration: "२ महिना"
  },
  {
    id: "story-3",
    name: "Anish Ghaley",
    neName: "अनिश घले",
    former: "Manual Rice Farm Laborer",
    neFormer: "धान खेतको शारीरिक कृषि मजदुर",
    newRole: "Smart Irrigation Operator",
    neNewRole: "स्मार्ट सिँचाइ प्रणाली प्राविधिक",
    avatarBg: "bg-cyan-600",
    initials: "AG",
    quote: "I saved up study credits by completing quizzes on smart water IoT. Now, I manage computerized hydro controllers across Ward 11 cooperatives.",
    neQuote: "मैले स्मार्ट पानी IoT मा हाजिरीजवाफ पुरा गरेर स्टडी पोइन्ट जम्मा गरेँ। अचेल म वडा ११ का सहकारीहरूमा कम्प्यूटरीकृत हाइड्रो कन्ट्रोलरहरू व्यवस्थापन गर्छु।",
    badge: "Eco-Grid Pioneer",
    neBadge: "हरित ग्रिड अग्रगामी",
    duration: "4 Months",
    neDuration: "४ महिना"
  }
];

interface LearningHubProps {
  completedTracks?: string[];
  setCompletedTracks?: React.Dispatch<React.SetStateAction<string[]>>;
}

export const LearningHub: React.FC<LearningHubProps> = ({ 
  completedTracks: propCompletedTracks, 
  setCompletedTracks: propSetCompletedTracks 
}) => {
  const { language, t } = useLanguage();
  
  // Backwards compatibility/Local fallback state
  const [localCompletedTracks, setLocalCompletedTracks] = useState<string[]>(() => {
    const saved = localStorage.getItem('butwal_completed_tracks');
    return saved ? JSON.parse(saved) : [];
  });
  
  const completedTracks = propCompletedTracks !== undefined ? propCompletedTracks : localCompletedTracks;
  const setCompletedTracks = (val: string[] | ((prev: string[]) => string[])) => {
    const nextCompleted = typeof val === 'function' ? val(completedTracks) : val;
    if (propSetCompletedTracks) {
      propSetCompletedTracks(nextCompleted);
    } else {
      setLocalCompletedTracks(nextCompleted);
      localStorage.setItem('butwal_completed_tracks', JSON.stringify(nextCompleted));
    }
  };

  const badges = [
    {
      id: "eco-grid-pioneer",
      name: "Butwal Eco-Grid Pioneer",
      neName: "हरित ग्रिड अग्रगामी",
      description: "Unlocked by mastering both Eco-Grid Solar & Smart Farming IoT tracks.",
      neDescription: "इलेक्ट्रिकल र स्मार्ट खेती IoT सीपहरु हासिल गरेपछि प्राप्त।",
      icon: Award,
      color: "from-emerald-50 to-teal-50 border-emerald-250 text-emerald-800 shadow-emerald-50",
      activeColor: "bg-emerald-600 ring-emerald-450 text-white",
      inactiveColor: "bg-slate-100 text-slate-400",
      requiredTracks: ["solar-operations", "smart-farming-iot"]
    },
    {
      id: "digital-architect",
      name: "Digital Fin-Tech Architect",
      neName: "डिजिटल वित्तीय वास्तुकार",
      description: "Unlocked by mastering both Database Bookkeeping & Modern React UI tracks.",
      neDescription: "डेटा-बुककिपिङ र आधुनिक रिएक्ट युआई सीपहरु हासिल गरेपछि प्राप्त।",
      icon: Cpu,
      color: "from-cyan-50 to-indigo-50 border-cyan-250 text-cyan-800 shadow-cyan-50",
      activeColor: "bg-cyan-600 ring-cyan-400 text-white",
      inactiveColor: "bg-slate-100 text-slate-400",
      requiredTracks: ["digital-bookkeeping", "web-development"]
    },
    {
      id: "resiliency-leader",
      name: "Resiliency Leader",
      neName: "लचिलोपन नेतृत्वकर्ता",
      description: "Unlocked by mastering any 3 or more high-demand skills in Butwal.",
      neDescription: "कुनै पनि ३ वा सोभन्दा बढी आवश्यक सीपहरु हासिल गरेपछि प्राप्त।",
      icon: Sparkles,
      color: "from-amber-50 to-yellow-50 border-amber-250 text-amber-800 shadow-amber-50",
      activeColor: "bg-amber-500 ring-amber-300 text-white",
      inactiveColor: "bg-slate-100 text-slate-400",
      requiredTracks: [] // Checked via count >= 3
    }
  ];

  // Lesson state variables
  const [selectedTrack, setSelectedTrack] = useState<InteractiveSkill | null>(PRESET_TRACKS[0]);
  const [currentQuizIndex, setCurrentQuizIndex] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizAnswered, setQuizAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [learningScore, setLearningScore] = useState<number>(150); // Simulating local study credits

  // Success stories state
  const [successStories, setSuccessStories] = useState<SuccessStory[]>(() => {
    const saved = localStorage.getItem('pathfinders_success_stories');
    return saved ? JSON.parse(saved) : DEFAULT_SUCCESS_STORIES;
  });
  const [isAddingStory, setIsAddingStory] = useState(false);
  const [newStoryName, setNewStoryName] = useState('');
  const [newStoryFormer, setNewStoryFormer] = useState('');
  const [newStoryNewRole, setNewStoryNewRole] = useState('');
  const [newStoryQuote, setNewStoryQuote] = useState('');
  const [newStoryBadge, setNewStoryBadge] = useState('Eco-Grid Pioneer');
  const [newStoryDuration, setNewStoryDuration] = useState('3 Months');

  const handleAddNewStory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStoryName.trim() || !newStoryFormer.trim() || !newStoryNewRole.trim() || !newStoryQuote.trim()) return;

    const initials = newStoryName
      .trim()
      .split(/\s+/)
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);

    const gradients = ['bg-emerald-500', 'bg-indigo-500', 'bg-cyan-600', 'bg-rose-500', 'bg-amber-500', 'bg-violet-500'];
    const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];

    const created: SuccessStory = {
      id: `custom-story-${Date.now()}`,
      name: newStoryName.trim(),
      neName: newStoryName.trim(),
      former: newStoryFormer.trim(),
      neFormer: newStoryFormer.trim(),
      newRole: newStoryNewRole.trim(),
      neNewRole: newStoryNewRole.trim(),
      avatarBg: randomGradient,
      initials: initials || "PA",
      quote: newStoryQuote.trim(),
      neQuote: newStoryQuote.trim(),
      badge: newStoryBadge,
      neBadge: newStoryBadge === 'Eco-Grid Pioneer' ? 'हरित ग्रिड अग्रगामी' : 'डिजिटल वित्तीय वास्तुकार',
      duration: newStoryDuration,
      neDuration: newStoryDuration
    };

    const updated = [created, ...successStories];
    setSuccessStories(updated);
    localStorage.setItem('pathfinders_success_stories', JSON.stringify(updated));

    // Reset
    setNewStoryName('');
    setNewStoryFormer('');
    setNewStoryNewRole('');
    setNewStoryQuote('');
    setIsAddingStory(false);
  };

  // Future skills advisor search variables
  const [interestedSkill, setInterestedSkill] = useState<string>('');
  const [background, setBackground] = useState<string>('');
  const [advisorLoading, setAdvisorLoading] = useState<boolean>(false);
  const [advisorResult, setAdvisorResult] = useState<any | null>(null);

  // Industry Future-Proofing Report states
  const [selectedSector, setSelectedSector] = useState<string>('Agri-Tech & Hydro-Smart Irrigation');
  const [customSector, setCustomSector] = useState<string>('');
  const [isCustomSector, setIsCustomSector] = useState<boolean>(false);
  const [reportLoading, setReportLoading] = useState<boolean>(false);
  const [reportProgressText, setReportProgressText] = useState<string>('');
  const [reportResult, setReportResult] = useState<any | null>(null);
  const [reportError, setReportError] = useState<string>('');

  // Handle report submission
  const handleGenerateReport = async (e: React.FormEvent) => {
    e.preventDefault();
    setReportLoading(true);
    setReportResult(null);
    setReportError('');

    const querySector = isCustomSector ? customSector : selectedSector;
    if (!querySector.trim()) {
      setReportError("Please enter or select a valid industry sector.");
      setReportLoading(false);
      return;
    }

    const progressSteps = [
      "Consulting current regional development goals...",
      "Analyzing global industrial automation trends...",
      "Matching skills indices with Butwal CTEVT modules...",
      "Injecting Anytime for Nepal newly framework guidelines...",
      "Finalizing dynamic foresight reporting..."
    ];

    let currentStep = 0;
    setReportProgressText(progressSteps[0]);
    const progressTimer = setInterval(() => {
      if (currentStep < progressSteps.length - 1) {
        currentStep++;
        setReportProgressText(progressSteps[currentStep]);
      }
    }, 1200);

    try {
      const res = await fetch('/api/generate-future-proofing-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sector: querySector })
      });

      const resData = await res.json();
      clearInterval(progressTimer);

      if (res.ok) {
        setReportResult(resData.data);
      } else {
        setReportError(resData.error || "Failed to compile the dynamic report. Please retry.");
      }
    } catch (err) {
      clearInterval(progressTimer);
      setReportError("Failed to reach the server. Check your system API link.");
      console.error(err);
    } finally {
      setReportLoading(false);
    }
  };

  // Handle quiz answer selection
  const handleAnswerSubmit = (optionIndex: number) => {
    if (quizAnswered) return;
    setSelectedAnswer(optionIndex);
    setQuizAnswered(true);
    
    if (optionIndex === selectedTrack?.quizzes[currentQuizIndex].correctIndex) {
      setScore(prev => prev + 1);
      setLearningScore(prev => prev + 50); // Increment credits
    }
  };

  // Handle proceeding to next quiz or completing
  const handleNextQuiz = () => {
    if (!selectedTrack) return;
    
    setSelectedAnswer(null);
    setQuizAnswered(false);

    if (currentQuizIndex + 1 < selectedTrack.quizzes.length) {
      setCurrentQuizIndex(prev => prev + 1);
    } else {
      // Completed last quiz on track
      if (!completedTracks.includes(selectedTrack.id)) {
        setCompletedTracks(prev => [...prev, selectedTrack.id]);
        setLearningScore(prev => prev + 100); // Massive boost for master completion
      }
      // Keep quiz in answered state but show summary
      setCurrentQuizIndex(selectedTrack.quizzes.length);
    }
  };

  const restartTrack = () => {
    setCurrentQuizIndex(0);
    setSelectedAnswer(null);
    setQuizAnswered(false);
    setScore(0);
  };

  const selectNewTrack = (track: InteractiveSkill) => {
    setSelectedTrack(track);
    setCurrentQuizIndex(0);
    setSelectedAnswer(null);
    setQuizAnswered(false);
    setScore(0);
  };

  // Fetch from the custom advisory API
  const handleAdvisorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!interestedSkill.trim()) return;

    setAdvisorLoading(true);
    setAdvisorResult(null);

    try {
      const response = await fetch('/api/future-skills-suggest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          interestedSkill: interestedSkill,
          background: background || 'General Work background'
        })
      });

      const resData = await response.json();
      if (resData.success) {
        setAdvisorResult(resData.data);
      } else {
        console.error('Failed to grab future skills insights.');
      }
    } catch (err) {
      console.error('Error contacting future advisor endpoint:', err);
    } finally {
      setAdvisorLoading(false);
    }
  };

  return (
    <div className="space-y-8" id="learning-hub-root">
      {/* Introduction Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full text-[10px] font-extrabold text-indigo-700 tracking-wider uppercase font-mono">
            <Compass className="w-3.5 h-3.5 text-indigo-600" />
            Butwal Active Retraining Initiative
          </div>
          <h1 className="text-2xl md:text-3xl font-heading font-extrabold text-slate-800 tracking-tight">
            Municipal Learning & Future Skills Hub
          </h1>
          <p className="text-sm text-slate-500 leading-relaxed font-sans">
            Inspired by the Anytime for Nepal newly framework policies. Test your knowledge on high-demand local skills, earn study points, and map what programs our municipality needs to implement for future labor updates in Rupandehi.
          </p>
        </div>

        {/* Dynamic Study Credits Tracker Card */}
        <div className="w-full md:w-auto bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 shadow-xl space-y-2 relative overflow-hidden min-w-[200px]">
          <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-xl"></div>
          <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-widest flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            ANYTIME NEPAL CREDITS
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-mono font-black text-white">{learningScore}</span>
            <span className="text-xs text-slate-400">Points</span>
          </div>
          <p className="text-[10px] text-slate-400 font-sans">
            Redeemable for certified CTEVT physical laboratory vouchers.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: ACTIVE RETRAINING CENTRE */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full justify-between">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-indigo-600 font-mono tracking-widest block">Core Skill Retraining Center</span>
                <h2 className="text-lg font-bold text-slate-800">Learn & Practice Demanded Core Skills</h2>
              </div>
              <span className="text-xs text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-full font-mono font-medium">
                {completedTracks.length}/{PRESET_TRACKS.length} Completed
              </span>
            </div>

            {/* Micro-Track selectors */}
            <div className="flex gap-2 overflow-x-auto pt-4 pb-1">
              {PRESET_TRACKS.map(track => {
                const isCompleted = completedTracks.includes(track.id);
                const isActive = selectedTrack?.id === track.id;
                
                return (
                  <button
                    key={track.id}
                    onClick={() => selectNewTrack(track)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border flex items-center gap-1.5 ${
                      isActive 
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-100'
                        : isCompleted
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-100'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5" /> : <BookOpen className="w-3.5 h-3.5" />}
                    {track.name.split(' & ')[0].split(' Relational')[0].substring(0, 22)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Lesson / Quiz Console content */}
          <div className="p-6 flex-1 flex flex-col justify-between">
            {selectedTrack && (
              <AnimatePresence mode="wait">
                <motion.div 
                  key={`${selectedTrack.id}-${currentQuizIndex}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.15 }}
                  className="space-y-6"
                >
                  {/* Skill Introduction display when starting or ongoing */}
                  {currentQuizIndex === 0 && !quizAnswered && (
                    <div className="bg-indigo-50/50 border border-indigo-100 rounded-xl p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] uppercase font-bold text-indigo-700 bg-white border border-indigo-100 px-2.5 py-0.5 rounded-full font-mono">{selectedTrack.ctevtCategory}</span>
                        <span className={`text-[10px] font-bold uppercase py-0.5 px-2 rounded font-mono ${
                          selectedTrack.demandTag === 'Critical' 
                            ? 'bg-red-100 text-red-800' 
                            : selectedTrack.demandTag === 'High' 
                              ? 'bg-amber-100 text-amber-800' 
                              : 'bg-indigo-100 text-indigo-800'
                        }`}>
                          {selectedTrack.demandTag} Demand in Butwal
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-800">{selectedTrack.name}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{selectedTrack.description}</p>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-indigo-100/60 mt-1">
                        <div className="text-[11px] text-slate-500 font-mono">
                          Estimate Master Time: <strong>{selectedTrack.hoursToMaster} Hours</strong> 
                        </div>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            if (completedTracks.includes(selectedTrack.id)) {
                              setCompletedTracks(completedTracks.filter(id => id !== selectedTrack.id));
                            } else {
                              setCompletedTracks([...completedTracks, selectedTrack.id]);
                              setLearningScore(prev => prev + 100);
                            }
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border ${
                            completedTracks.includes(selectedTrack.id)
                              ? 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600'
                              : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-200'
                          }`}
                        >
                          {completedTracks.includes(selectedTrack.id) ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                              {language === 'ne' ? 'सीप हासिल भयो (हटाउनुहोस्)' : 'Mastered (Unmark)'}
                            </>
                          ) : (
                            <>
                              <Award className="w-3.5 h-3.5" />
                              {language === 'ne' ? 'सीप मास्टर गर्नुहोस्' : 'Mark as Mastered'}
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Standard lesson question */}
                  {currentQuizIndex < selectedTrack.quizzes.length ? (
                    <div className="space-y-4">
                      {/* Progress dots */}
                      <div className="flex gap-1.5 items-center">
                        {selectedTrack.quizzes.map((_, idx) => (
                          <div 
                            key={idx} 
                            className={`h-2 rounded-full transition-all ${
                              idx === currentQuizIndex 
                                ? 'w-8 bg-indigo-600' 
                                : idx < currentQuizIndex 
                                  ? 'w-2 bg-emerald-500' 
                                  : 'w-2 bg-slate-200'
                            }`}
                          />
                        ))}
                        <span className="text-[10px] text-slate-400 font-mono ml-2">Module {currentQuizIndex + 1} of {selectedTrack.quizzes.length}</span>
                      </div>

                      {/* Question Text */}
                      <h4 className="text-sm md:text-base font-bold text-slate-800 leading-snug">
                        {selectedTrack.quizzes[currentQuizIndex].question}
                      </h4>

                      {/* Multichoice options */}
                      <div className="space-y-2 pt-2">
                        {selectedTrack.quizzes[currentQuizIndex].options.map((option, idx) => {
                          const isCorrect = idx === selectedTrack.quizzes[currentQuizIndex].correctIndex;
                          const isSelected = selectedAnswer === idx;
                          
                          let btnStyle = "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-350";
                          if (quizAnswered) {
                            if (isCorrect) {
                              btnStyle = "bg-emerald-50 border-emerald-500 text-emerald-900 font-medium";
                            } else if (isSelected) {
                              btnStyle = "bg-red-50 border-red-400 text-red-900";
                            } else {
                              btnStyle = "bg-slate-50 border-slate-100 text-slate-400 cursor-not-allowed";
                            }
                          }

                          return (
                            <button
                              key={idx}
                              onClick={() => handleAnswerSubmit(idx)}
                              disabled={quizAnswered}
                              className={`w-full text-left p-3.5 rounded-xl border text-xs transition-all flex items-center justify-between ${btnStyle}`}
                            >
                              <div className="flex items-center gap-3">
                                <span className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-mono text-slate-400 flex-shrink-0">
                                  {String.fromCharCode(65 + idx)}
                                </span>
                                <span>{option}</span>
                              </div>
                              {quizAnswered && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />}
                              {quizAnswered && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-red-550 flex-shrink-0" />}
                            </button>
                          );
                        })}
                      </div>

                      {/* Quiz Explainer card */}
                      {quizAnswered && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="p-4 rounded-xl text-xs bg-slate-50 border border-slate-200 leading-relaxed font-sans mt-3 space-y-1.5"
                        >
                          <div className="flex items-center gap-1.5 font-bold text-slate-700">
                            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                            Active Concept Insights:
                          </div>
                          <p className="text-slate-600">{selectedTrack.quizzes[currentQuizIndex].explanation}</p>
                          <p className="text-[10px] font-mono text-emerald-600 font-bold block pt-1">
                            {selectedAnswer === selectedTrack.quizzes[currentQuizIndex].correctIndex 
                              ? "+50 NEA Points Awarded for precision matching!" 
                              : "Review completed. Proceed to advance training levels."}
                          </p>
                        </motion.div>
                      )}
                    </div>
                  ) : (
                    /* Final Track Summary State */
                    <div className="py-8 text-center space-y-5">
                      <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600 shadow-inner">
                        <Award className="w-8 h-8" />
                      </div>
                      <div className="space-y-1.5">
                        <h4 className="text-base font-bold text-slate-800">Track Skill Modules Complete!</h4>
                        <p className="text-xs text-slate-500 max-w-sm mx-auto">
                          You have answered {score} out of {selectedTrack.quizzes.length} questions correctly. Your skills telemetry metrics in Butwal have been dynamically updated!
                        </p>
                      </div>

                      <div className="p-4 bg-emerald-50 border border-emerald-100 max-w-xs mx-auto rounded-xl text-xs text-emerald-800">
                        <span className="font-bold block uppercase text-[10px]">Active Labour Certification</span>
                        <span>Sponsors Level 1 Digital Competency standard under Butwal's Skills-First Registry</span>
                      </div>

                      <div className="flex justify-center gap-3">
                        <button
                          onClick={restartTrack}
                          className="px-4 py-2 bg-slate-100 hover:bg-slate-100 text-slate-600 text-xs font-bold rounded-xl flex items-center gap-2 transition"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          Retake Quiz
                        </button>
                        <button
                          onClick={() => {
                            // Proceed to another track
                            const remaining = PRESET_TRACKS.find(t => !completedTracks.includes(t.id));
                            if (remaining) {
                              selectNewTrack(remaining);
                            } else {
                              selectNewTrack(PRESET_TRACKS[0]);
                            }
                          }}
                          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-100 flex items-center gap-1.5 transition"
                        >
                          Next Training Track
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            )}
          </div>

          {/* Module foot action buttons */}
          {selectedTrack && currentQuizIndex < selectedTrack.quizzes.length && (
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button
                disabled={!quizAnswered}
                onClick={handleNextQuiz}
                className={`px-4 py-2 rounded-xl text-xs font-bold font-sans flex items-center gap-1.5 transition ${
                  quizAnswered 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100 cursor-pointer' 
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                {currentQuizIndex + 1 === selectedTrack.quizzes.length ? 'Complete Track' : 'Next Question'}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: AI FUTURE SKILLS ADVISOR */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Custom Advisory Search Tool Form */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-indigo-700 text-xs font-bold uppercase tracking-wider">
                <Cpu className="w-4 h-4 text-indigo-500" />
                Strategic Future Skill Advisor
              </div>
              <h3 className="text-base font-bold text-slate-800">What do you want to learn?</h3>
              <p className="text-xs text-slate-500">
                Type any skill (e.g. Drone Piloting, CNC Wood Work, Ayurvedic Export, Cloud Computing) and discover its future-proofing recommendations.
              </p>
            </div>

            <form onSubmit={handleAdvisorSubmit} className="space-y-3.5">
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-slate-400 font-mono">Present Background / Work Experience</label>
                <input
                  type="text"
                  placeholder="e.g. Traditional Farmer, Taxi Driver, Retail Assistant"
                  value={background}
                  onChange={(e) => setBackground(e.target.value)}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 bg-slate-50/50"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-slate-400 font-mono">Skill or Career Path of Interest</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Solar Engineering, Drone Spraying, Mobile Mechanics"
                  value={interestedSkill}
                  onChange={(e) => setInterestedSkill(e.target.value)}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 bg-slate-50/50 font-medium"
                />
              </div>

              <button
                type="submit"
                disabled={advisorLoading}
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {advisorLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-white" />
                    Projecting Rupandehi Markets...
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    Request Future Skills Diagnostics
                  </>
                )}
              </button>
            </form>
          </div>

          {/* AI Advisor Response Render Display */}
          <AnimatePresence mode="wait">
            {advisorResult ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-indigo-950 text-white p-6 rounded-2xl border border-indigo-900 shadow-xl space-y-5"
              >
                {/* Visual badge */}
                <div className="flex items-center justify-between border-b border-indigo-900/60 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-indigo-400" />
                    </div>
                    <div>
                      <span className="text-[9px] uppercase font-bold tracking-wider text-indigo-300 font-mono">Gemini Strategic Prognosis</span>
                      <h4 className="text-xs font-black font-heading text-white">{advisorResult.interestedSkill}</h4>
                    </div>
                  </div>
                  <span className="text-[8px] uppercase bg-indigo-500/20 border border-indigo-500/30 px-2 py-0.5 rounded font-mono font-black text-indigo-300">
                    5-Year Horizon
                  </span>
                </div>

                {/* Local market outlook */}
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-indigo-400 tracking-wider font-mono flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5 text-indigo-400" />
                    Localized Rupandehi Market Outlook
                  </span>
                  <p className="text-xs text-indigo-100 font-sans leading-relaxed">
                    {advisorResult.marketOutlook}
                  </p>
                </div>

                {/* WHAT WE MUST IMPLEMENT SECTION (Directly matching user query feedback) */}
                <div className="space-y-3 bg-indigo-900/40 p-4 rounded-xl border border-indigo-900/50">
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider font-mono flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 text-amber-400" />
                      What We Need to Implement in Our Skills Curricula
                    </span>
                    <p className="text-[10px] text-indigo-300 leading-snug font-sans">
                      The Anytime for Nepal model relies on proactive training systems. Here is what Butwal Municipality must deploy to make this skill future-proof:
                    </p>
                  </div>
                  
                  <ul className="space-y-2 text-xs">
                    {advisorResult.municipalRecommendations?.map((rec: string, index: number) => (
                      <li key={index} className="flex gap-2.5 items-start text-indigo-50 leading-relaxed font-sans">
                        <span className="w-4 h-4 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 flex items-center justify-center text-[9px] font-mono flex-shrink-0 mt-0.5">
                          {index + 1}
                        </span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Learner's Individual Roadmap */}
                <div className="space-y-3 pt-1">
                  <span className="text-[10px] uppercase font-bold text-indigo-400 tracking-wider font-mono flex items-center gap-1">
                    <GraduationCap className="w-4 h-4 text-indigo-400" />
                    Your Personalized Learning Steps
                  </span>

                  <div className="space-y-3 font-sans">
                    {advisorResult.learnerRoadmap?.map((step: any, n: number) => (
                      <div key={n} className="flex gap-3 items-start">
                        <div className="w-5 h-5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-mono font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                          {step.step || n + 1}
                        </div>
                        <div className="space-y-0.5 text-xs">
                          <strong className="text-white font-bold block">{step.title}</strong>
                          <p className="text-indigo-200 text-[11px] leading-relaxed">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            ) : (
              /* Advisor Placeholder state card */
              <div className="p-6 border border-dashed border-slate-200 rounded-2xl text-center space-y-3 bg-white/50 text-slate-500">
                <Lightbulb className="w-10 h-10 text-slate-400 mx-auto" />
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-slate-700">Explore Future Occupations</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans max-w-xs mx-auto">
                    Submit your background and interest on the form above to trigger smart foresight mappings, local NEA integration advisories, and school implementation paths.
                  </p>
                </div>
              </div>
            )}
          </AnimatePresence>

          {/* Digital Badges Showcase */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-indigo-700 text-xs font-bold uppercase tracking-wider font-mono">
                <Award className="w-4 h-4 text-indigo-500" />
                {language === 'ne' ? 'डिजिटल ब्याजहरू' : 'Digital Badges Showcase'}
              </div>
              <p className="text-xs text-slate-500 font-sans">
                {language === 'ne' 
                  ? 'सम्बन्धित सीपहरूमा महारत हासिल गरी विशेष नगरपालिका ब्याजहरू अनलक गर्नुहोस्।' 
                  : 'Earn special municipal badges by mastering related competencies.'}
              </p>
            </div>

            <div className="space-y-3">
              {badges.map(badge => {
                const isUnlocked = badge.id === 'resiliency-leader' 
                  ? completedTracks.length >= 3 
                  : badge.requiredTracks.every(tId => completedTracks.includes(tId));
                
                const BadgeIcon = badge.icon;
                
                return (
                  <div 
                    key={badge.id}
                    className={`p-4 rounded-xl border transition-all duration-300 relative overflow-hidden flex items-start gap-3.5 bg-gradient-to-br ${
                      isUnlocked 
                        ? `${badge.color} shadow-sm border-slate-205`
                        : 'bg-slate-50/50 border-slate-200/60 opacity-60'
                    }`}
                  >
                    {/* Active/Inactive state glowing ring indicator */}
                    <div className={`p-2.5 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      isUnlocked ? badge.activeColor : badge.inactiveColor
                    }`}>
                      <BadgeIcon className="w-5 h-5" />
                    </div>

                    <div className="space-y-1 flex-1">
                      <div className="flex items-center justify-between">
                        <strong className="text-xs font-bold text-slate-800">
                          {language === 'ne' ? badge.neName : badge.name}
                        </strong>
                        <span className={`text-[9px] px-2 py-0.5 rounded-full font-mono font-bold uppercase tracking-wider ${
                          isUnlocked 
                            ? 'bg-emerald-500 text-white shadow-sm font-semibold' 
                            : 'bg-slate-200 text-slate-500'
                        }`}>
                          {isUnlocked 
                            ? (language === 'ne' ? 'सक्रिय / Active' : 'Active') 
                            : (language === 'ne' ? 'लक्ड / Locked' : 'Locked')}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 font-sans leading-normal">
                        {language === 'ne' ? badge.neDescription : badge.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick static banner explaining the flexicurity retrain pillar */}
          <div className="p-5 bg-slate-900 border border-slate-800 text-white rounded-2xl flex items-start gap-4 shadow">
            <Users className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <strong className="text-emerald-400 font-bold block tracking-tight">Eradicating Unemployed Inaction</strong>
              <p className="text-slate-400 font-sans leading-relaxed text-[11px]">
                Under Anytime for Nepal policies, retraining is not an optional leisure path—it is a secure, fully-supported public project. The Butwal Mayor's council guarantees study spaces and free material access across all local ward networks.
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* SUCCESS STORIES SECTION */}
      <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-indigo-100/60">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-indigo-700 font-mono tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-500 animate-pulse" />
              {language === 'ne' ? 'पाथफाइन्डर्स सफलताका कथाहरू' : 'Pathfinders Alumni Success Stories'}
            </span>
            <h3 className="text-xl font-bold tracking-tight text-slate-800">
              {language === 'ne' ? 'बुटवलका सफल नागरिकहरूको अनुभव' : 'Real Career Transitions in Butwal'}
            </h3>
            <p className="text-xs text-slate-500 max-w-xl font-sans">
              {language === 'ne' 
                ? 'हाम्रो प्रणाली मार्फत सीप रूपान्तरण गरी नयाँ पेशा र क्षेत्रमा सफलता हासिल गरेका केही प्रेरणादायी उद्यमी र मजदुरहरू।' 
                : 'See how local residents bridged traditional backgrounds into tech-enabled, high-impact regional vocations.'}
            </p>
          </div>

          <button
            onClick={() => setIsAddingStory(!isAddingStory)}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            {isAddingStory 
              ? (language === 'ne' ? 'बन्द गर्नुहोस्' : 'Close Form') 
              : (language === 'ne' ? 'आफ्नो सफलता साझा गर्नुहोस्' : 'Share Your Story')}
          </button>
        </div>

        {/* Expandable Form to submit a success story */}
        <AnimatePresence>
          {isAddingStory && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              onSubmit={handleAddNewStory}
              className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-4 overflow-hidden"
            >
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
                {language === 'ne' ? 'आफ्नो सफलताको यात्रा दर्ता गर्नुहोस्' : 'Submit Your Transition Story'}
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block">{language === 'ne' ? 'तपाईंको नाम' : 'Full Name'}</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g., Ramesh Giri"
                    value={newStoryName}
                    onChange={(e) => setNewStoryName(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block">{language === 'ne' ? 'पहिलेको पेशा / काम' : 'Former Role/Background'}</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g., Traditional Tailor, Brick Loader"
                    value={newStoryFormer}
                    onChange={(e) => setNewStoryFormer(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block">{language === 'ne' ? 'नयाँ पेशा / पद' : 'New Role / Vocation'}</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g., E-Fleet Scheduler, Web Admin"
                    value={newStoryNewRole}
                    onChange={(e) => setNewStoryNewRole(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block">{language === 'ne' ? 'प्राप्त ब्याज' : 'Badge Earned'}</label>
                    <select 
                      value={newStoryBadge}
                      onChange={(e) => setNewStoryBadge(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 outline-none focus:border-indigo-500"
                    >
                      <option value="Eco-Grid Pioneer">Eco-Grid Pioneer</option>
                      <option value="Digital Architect">Digital Architect</option>
                      <option value="Resiliency Leader">Resiliency Leader</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block">{language === 'ne' ? 'समय अवधि' : 'Retraining Duration'}</label>
                    <select 
                      value={newStoryDuration}
                      onChange={(e) => setNewStoryDuration(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 outline-none focus:border-indigo-500"
                    >
                      <option value="1 Month">1 Month</option>
                      <option value="2 Months">2 Months</option>
                      <option value="3 Months">3 Months</option>
                      <option value="4 Months">4 Months</option>
                      <option value="5+ Months">5+ Months</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block">
                  {language === 'ne' ? 'तपाईंको विचार / सन्देश' : 'Your Testimony / Review'}
                </label>
                <textarea 
                  required
                  rows={3}
                  placeholder={language === 'ne' ? 'पाथफाइन्डर्सले कसरी मद्दत गर्यो...' : 'How did Pathfinders help you pivot your skill sets...'}
                  value={newStoryQuote}
                  onChange={(e) => setNewStoryQuote(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                {language === 'ne' ? 'सफलता यात्रा बुझाउनुहोस्' : 'Publish Success Journey'}
              </button>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Grid of Stories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-1">
          {successStories.map((story) => {
            const displayName = language === 'ne' ? story.neName : story.name;
            const displayFormer = language === 'ne' ? story.neFormer : story.former;
            const displayNewRole = language === 'ne' ? story.neNewRole : story.newRole;
            const displayQuote = language === 'ne' ? story.neQuote : story.quote;
            const displayBadge = language === 'ne' ? story.neBadge : story.badge;
            const displayDuration = language === 'ne' ? story.neDuration : story.duration;

            return (
              <div 
                key={story.id} 
                className="p-5 rounded-2xl border border-slate-150 bg-slate-50/40 hover:bg-white hover:shadow-md transition-all duration-300 flex flex-col justify-between space-y-4 hover:border-slate-300 relative group"
              >
                {/* Floating quote background decorator */}
                <div className="absolute right-4 top-4 text-indigo-50/80 group-hover:text-indigo-100/65 pointer-events-none transition-colors">
                  <Quote className="w-8 h-8 fill-current rotate-180" />
                </div>

                <div className="space-y-3 relative z-10">
                  {/* Avatar & Badge header info */}
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-mono font-black text-xs ${story.avatarBg}`}>
                      {story.initials}
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="text-xs font-black text-slate-800 leading-none">{displayName}</h4>
                      <span className="inline-flex text-[9px] font-mono px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100 font-semibold">
                        {displayBadge}
                      </span>
                    </div>
                  </div>

                  {/* Horizontal Former vs Current timeline row */}
                  <div className="p-3 bg-white rounded-xl border border-slate-100 space-y-2 text-[11px] shadow-2xs">
                    <div className="flex justify-between items-center text-slate-405 font-mono text-[9px] uppercase font-bold">
                      <span>{language === 'ne' ? 'पहिले' : 'From'}</span>
                      <span>{language === 'ne' ? 'अहिले' : 'To'}</span>
                    </div>
                    <div className="flex items-center justify-between gap-1">
                      <div className="flex-1 min-w-0">
                        <span className="font-sans font-bold text-slate-650 block truncate" title={displayFormer}>
                          {displayFormer}
                        </span>
                      </div>
                      <div className="flex flex-col items-center flex-shrink-0 px-2">
                        <span className="text-[9px] text-indigo-650 font-bold font-mono tracking-tighter block leading-none">
                          {displayDuration}
                        </span>
                        <span className="text-slate-400 font-black">→</span>
                      </div>
                      <div className="flex-1 min-w-0 text-right">
                        <span className="font-sans font-bold text-emerald-750 block truncate" title={displayNewRole}>
                          {displayNewRole}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Testimonial Quote */}
                  <p className="text-xs text-slate-600 font-sans leading-relaxed italic">
                    "{displayQuote}"
                  </p>
                </div>

                {/* Highly polished card footer */}
                <div className="border-t border-slate-100/80 pt-3 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                  <span className="flex items-center gap-1">
                    <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                    {language === 'ne' ? 'पेशा परिवर्तन' : 'Career Pivoted'}
                  </span>
                  <span className="font-bold text-slate-500 uppercase">
                    {language === 'ne' ? 'प्रमाणित' : 'Verified Case'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* FULL WIDTH SECTION: INTERACTIVE FUTURE-PROOFING PROGNOSIS BAR */}
      <div className="bg-slate-950 border border-slate-800 text-slate-100 rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden space-y-6">
        {/* Glow absolute decoration */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-60 h-60 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

        {/* Head branding */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 bg-indigo-500/15 border border-indigo-500/30 px-3 py-1 rounded-full text-[10px] font-mono tracking-widest text-indigo-400 font-bold uppercase">
              <Globe className="w-3.5 h-3.5 text-indigo-400" />
              Dynamic Industry Foresight
            </div>
            <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              Future-Proofing Industry Advisory
            </h2>
            <p className="text-xs text-slate-400 max-w-xl font-sans leading-relaxed">
              Evaluate how current global tech trends (such as IoT, remote telemetry, automation) influence Butwal's local sector resilience and what we must implement in training curricula.
            </p>
          </div>

          {/* Quick industry quick-pick selectors */}
          <div className="flex flex-wrap gap-2 pt-2 lg:pt-0">
            {[
              "Agri-Tech & Smart Irrigation",
              "E-Mobility & Electric Fleet Operations",
              "Information Tech & Local Cloud Operations",
              "Renewable Solar & Microgrids"
            ].map(sec => (
              <button
                key={sec}
                onClick={() => {
                  setSelectedSector(sec);
                  setIsCustomSector(false);
                }}
                className={`px-3 py-1.5 rounded-xl text-[10px] uppercase tracking-wider font-extrabold transition-all border font-mono ${
                  selectedSector === sec && !isCustomSector
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-900'
                    : 'bg-slate-900 text-slate-350 border-slate-800 hover:bg-slate-800'
                }`}
              >
                {sec.split(' & ')[0]}
              </button>
            ))}
            <button
              onClick={() => setIsCustomSector(true)}
              className={`px-3 py-1.5 rounded-xl text-[10px] uppercase tracking-wider font-extrabold transition-all border font-mono ${
                isCustomSector
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-900'
                  : 'bg-slate-900 text-slate-350 border-slate-800 hover:bg-slate-800'
              }`}
            >
              Custom...
            </button>
          </div>
        </div>

        {/* Customized input form */}
        <form onSubmit={handleGenerateReport} className="bg-slate-900/60 p-4 rounded-2xl border border-slate-850 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-8 space-y-1.5">
            <label className="text-[10px] uppercase font-mono tracking-wider font-extrabold text-slate-400 block">
              {isCustomSector ? "Enter Custom Industry Sector Name" : "Active Industry Focus Path"}
            </label>
            {isCustomSector ? (
              <input
                type="text"
                required
                placeholder="e.g., Drone Spraying Logistics, Bio-Medical Assembly, Electric Rickshaw Maintenance"
                value={customSector}
                onChange={(e) => setCustomSector(e.target.value)}
                className="w-full text-xs p-3 rounded-xl border border-slate-800 bg-slate-950 text-white outline-none focus:border-indigo-500"
              />
            ) : (
              <div className="p-3 text-xs rounded-xl bg-slate-950 border border-slate-800 text-slate-200 font-semibold font-mono">
                {selectedSector}
              </div>
            )}
          </div>

          <div className="md:col-span-4">
            <button
              type="submit"
              disabled={reportLoading}
              className="w-full py-3 bg-white hover:bg-slate-100 text-slate-950 rounded-xl text-xs font-black transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {reportLoading ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  Generating Report...
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                  Compile Future-Proof Analysis
                </>
              )}
            </button>
          </div>
        </form>

        {/* Loading display state */}
        {reportLoading && (
          <div className="p-12 text-center rounded-2xl border border-dashed border-slate-800 bg-slate-950/40 space-y-3">
            <RefreshCw className="w-8 h-8 animate-spin text-indigo-400 mx-auto" />
            <div className="space-y-1">
              <p className="text-xs text-indigo-300 font-mono tracking-widest uppercase font-bold">{reportProgressText}</p>
              <p className="text-[11px] text-slate-500">Contacting municipal decision engines and drawing Anytime for Nepal newly framework guidelines...</p>
            </div>
          </div>
        )}

        {/* Error state */}
        {reportError && (
          <div className="p-4 rounded-xl text-xs bg-red-950/50 border border-red-900/60 text-red-300 flex items-center gap-2.5">
            <ShieldAlert className="w-4 h-4 text-red-400" />
            <span>{reportError}</span>
          </div>
        )}

        {/* Beautiful Dynamic Report display */}
        {reportResult && !reportLoading && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2"
          >
            {/* Sector overview card (Left 5 cols) */}
            <div className="lg:col-span-5 bg-slate-900/30 p-5 rounded-2xl border border-slate-800/80 space-y-6">
              <div className="space-y-1">
                <span className="text-[10px] text-indigo-400 font-mono uppercase tracking-widest block font-bold">Foresight Diagnosis</span>
                <h3 className="text-base font-extrabold text-white">{reportResult.sectorName}</h3>
              </div>

              {/* Resilience Radial / Percent indicator */}
              <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-850/80 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-300 font-sans">Municipal Workforce Readiness Metrics</span>
                  <span className="text-sm font-mono font-black text-emerald-400">{reportResult.resilienceScore}% Ready</span>
                </div>
                {/* Visual bar meter */}
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-500 rounded-full transition-all duration-1000"
                    style={{ width: `${reportResult.resilienceScore}%` }}
                  ></div>
                </div>
                <div className="flex items-center justify-between text-[9px] text-slate-500 font-mono">
                  <span>Traditional (0%)</span>
                  <span>Transitional (50%)</span>
                  <span>Optimized (100%)</span>
                </div>
              </div>

              {/* Global redirections trend description */}
              <div className="space-y-1.5 font-sans">
                <span className="text-[10px] uppercase font-bold text-indigo-400 font-mono tracking-wider flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-indigo-400" />
                  Global Trend Realignment
                </span>
                <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/40 p-4 rounded-xl border border-slate-850">
                  {reportResult.globalTrend}
                </p>
              </div>

              {/* Local gaps context */}
              <div className="space-y-1.5 font-sans">
                <span className="text-[10px] uppercase font-bold text-amber-400 font-mono tracking-wider flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
                  Rupandehi Context Gaps & Fragilities
                </span>
                <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/40 p-4 rounded-xl border border-slate-850">
                  {reportResult.localContextGaps}
                </p>
              </div>
            </div>

            {/* Inventions (Right 7 cols of bento-grid matching) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* CTEVT / Recommendations upgrade block */}
              <div className="space-y-3">
                <div className="space-y-1">
                  <span className="text-[10px] text-emerald-400 font-mono uppercase tracking-widest block font-bold">Curriculum Guidelines</span>
                  <h4 className="text-xs font-bold uppercase text-slate-300 tracking-wide font-sans">
                    What we need to implement in our skill/education programs for future uses:
                  </h4>
                  <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
                    Municipal and cooperative actions that local colleges must establish to support secure, systemic workforce flexicurity transitions:
                  </p>
                </div>

                <div className="space-y-3 font-sans">
                  {reportResult.recommendedUpgrades?.map((upg: any, idx: number) => (
                    <div key={idx} className="bg-slate-900/20 p-4 rounded-xl border border-slate-800 flex gap-4 items-start">
                      <span className="w-6 h-6 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center text-xs font-mono font-bold flex-shrink-0">
                        {idx + 1}
                      </span>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-white leading-tight">{upg.upgradeTitle}</span>
                          <span className="text-[9px] uppercase font-mono font-bold bg-indigo-950/80 border border-indigo-900 text-indigo-300 px-1.5 py-0.5 rounded">
                            {upg.impact}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-450 leading-relaxed">
                          {upg.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Emerging Careers forecast */}
              <div className="space-y-3 pt-2">
                <span className="text-[10px] text-emerald-400 font-mono uppercase tracking-widest block font-bold">Emerging Career Matrix</span>
                <h4 className="text-xs font-bold uppercase text-slate-300 tracking-wide font-sans">
                  Forecasted Job Opportunities (5-10 Year Horizon)
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {reportResult.emergingJobs?.map((job: any, jidx: number) => (
                    <div key={jidx} className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800 space-y-3 font-sans flex flex-col justify-between">
                      <div className="space-y-1.5">
                        <strong className="text-xs font-bold text-white block leading-snug">{job.title}</strong>
                        <p className="text-[10px] text-slate-400 leading-snug">
                          <span className="text-slate-500 font-semibold">Skills:</span> {job.skillsRequired}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-slate-800">
                        <span className="text-[9px] text-indigo-400 uppercase font-mono block">Salary Expectation</span>
                        <span className="text-[11px] font-mono font-bold text-slate-200 block">{job.salaryOutlook}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </div>

    </div>
  );
};
