import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const PORT = 3000;

// Hardcoded Simulated Profiles for Butwal, Nepal
const DEMO_PROFILES: Record<string, any> = {
  "brick-kiln-pivot": {
    name: "Ramesh Thapa",
    currentTitle: "Operations Supervisor, Butwal Brick Kiln Co.",
    targetRole: "Solar Installation Supervisor / Renewable Energy Overseer",
    pivotAnalysis: {
      isPivot: true,
      logic: "Transitioning heavy operations planning and high-temperature kiln thermal safety supervision into Solar Microgrid and Renewable Energy Field Operations. Heavy machinery supervision translates directly into clean-tech site coordination, safety compliance, and team leadership.",
      transferableStrengths: [
        "Traditional Site Safety Standards -> Clean Energy OSHA Protocols",
        "Personnel Rostering & Dispatch -> Multi-site Solar Panel Assembly Layout",
        "High-temperature thermal regulation -> Photo-voltaic heat-sink awareness"
      ]
    },
    competencies: [
      { name: "Field Resource Planning", category: "Transferable", score: 85, description: "Managing roster setups and material dispatch under extreme outdoor constraints." },
      { name: "Grid System Coordination", category: "Technical", score: 40, description: "Basic understanding of series and parallel circuitry; requires training on solar inverter sync." },
      { name: "Industrial Safety Regulations", category: "Domain", score: 90, description: "Mastery of physical plant security, high-temperature hazard control, and staff training." },
      { name: "Crisis Management", category: "Meta-Skill", score: 88, description: "Folk-handling high-pressure operational failures with zero injury rates over 6 years." },
      { name: "Microgrid Operations", category: "Technical", score: 30, description: "Theoretical grasp of Nepal Electricity Authority (NEA) solar feeding schemes." }
    ],
    talentGraph: {
      summary: "Ramesh possesses robust physical deployment and safety credentials. His transition from high-hazard kiln machinery to solar assembly is driven by high mechanical transferable aptitude combined with local compliance knowledge in Rupandehi District.",
      nodes: [
        { id: "safety", label: "Kiln Thermals & Safety Protocols", category: "Origin Expertise", weight: 90 },
        { id: "leadership", label: "Operations Team Coordination", category: "Transferable Skill", weight: 85 },
        { id: "solar", label: "Solar Microgrid Overseeing", category: "Target competency", weight: 35 },
        { id: "wiring", label: "NEA Electrical Codes", category: "Required Skill", weight: 45 }
      ],
      links: [
        { source: "safety", target: "solar", reason: "Industrial thermal hazard expertise simplifies Solar panel electrical safety standards perfectly." },
        { source: "leadership", target: "solar", reason: "Directing shifts of 40 manual workers maps with 95% alignment to commanding solar installation field crews." }
      ]
    },
    skillGaps: [
      { skillName: "Photovoltaic (PV) Inverter Calibration & Synchronization", userLevel: 25, marketDemand: 85, description: "Synchronizing modern off-grid solar storage batteries with standard smart meters.", estimatedHoursToBridge: 45 },
      { skillName: "NEA Grid Integration Codes", userLevel: 45, marketDemand: 80, description: "Understanding rules for injecting microgrid energy back into the Nepali National Grid system.", estimatedHoursToBridge: 20 },
      { skillName: "Digital Component Diagnostics", userLevel: 35, marketDemand: 75, description: "Using cloud dashboard tools to monitor module-level solar output.", estimatedHoursToBridge: 30 }
    ],
    roadmap: [
      {
        id: 1,
        milestone: "Obtain Basic PV Installer Certification",
        timeBound: "Month 1 (40 Hours)",
        actions: [
          "Complete CTEVT physical training modules for Solar Technicians locally in Butwal.",
          "Study standard IEEE solar wiring symbols and safety manual."
        ],
        resources: [
          { name: "CTEVT Nepal Solar Technical Curriculum Guides", url: "https://www.ctevt.org.np", platform: "CTEVT Nepal" },
          { name: "Free Photovoltaic Basics Course", url: "https://www.edx.org", platform: "Delft x EDX" }
        ]
      },
      {
        id: 2,
        milestone: "Practice Meter Sync & Inverter Safety",
        timeBound: "Month 2 (30 Hours)",
        actions: [
          "Shadow local Solar Nepal mechanics during private setups in Joyti Nagar, Butwal.",
          "Master voltage testing equipment and high-current protection schemes."
        ],
        resources: [
          { name: "Real-world Inverter Setup Guides", url: "https://www.solar-electric.com", platform: "AltE Academy" }
        ]
      },
      {
        id: 3,
        milestone: "Apply for Municipal Infrastructure Apprenticeship",
        timeBound: "Month 3 (Local On-Site)",
        actions: [
          "Submit credential maps through the Mayor's Skills Platform.",
          "Engage in hands-on community projects converting public streetlights to solar power."
        ],
        resources: [
          { name: "Butwal Municipal Community Infrastructure Initiatives", url: "#", platform: "Mayor's Office Portal" }
        ]
      }
    ],
    matches: [
      {
        id: "m-1",
        type: "Job",
        title: "Clean Energy Site Supervisor",
        anonymousEmployer: "Top-Tier Solar Distribution Enterprise, Lumbini Province",
        location: "Butwal-12, Nepal",
        matchScore: 84,
        matchingSkills: ["Field Resource Planning", "Industrial Safety Regulations", "Crisis Management"],
        gapSkills: ["PV Inverter Calibration"],
        compensation: "NPR 45,000 - 55,000 / month",
        relevanceExplanation: "Employer prioritizes physical discipline, safety records, and local Lumbini dialect coordination. They offer a 2-week internal transition course on inverter mapping to make up for technical gaps."
      },
      {
        id: "m-2",
        type: "Internship",
        title: "Micro-Hydro Operator & Installer",
        anonymousEmployer: "Regional Hydropower Planning Syndicate",
        location: "Khadgabasti, Rupandehi",
        matchScore: 78,
        matchingSkills: ["Field Resource Planning", "Industrial Safety Regulations"],
        gapSkills: ["Digital Component Diagnostics"],
        compensation: "NPR 25,000 / month stipend",
        relevanceExplanation: "Direct alignment on structural oversight. Strong candidate to transition under their active learning program designed specifically for mechanics from traditional manufacturing industries."
      }
    ]
  },
  "agri-retail-pivot": {
    name: "Srijana Adhikari",
    currentTitle: "Cooperative Bookkeeper & Retail Clerk, Butwal Agro-Coop",
    targetRole: "Business Operations Specialist & Junior Data Analyst",
    pivotAnalysis: {
      isPivot: true,
      logic: "Transitioning traditional crop inventory logs, seasonal ledger calculations, and regional merchant data records into structured, database-driven business operations. Translates offline retail and community cooperative records into clean enterprise spreadsheets and automated CRM management.",
      transferableStrengths: [
        "Offline Ledger Tracking -> Google Sheets / MS Excel Data Automation",
        "Co-Op Customer Relations -> Junior CRM Account Coordination",
        "Seasonal Crop Demands Analysis -> Business Intelligence & Sales Forecasting"
      ]
    },
    competencies: [
      { name: "Data Archival & Auditing", category: "Transferable", score: 82, description: "Reconciling complex agricultural cash flows and government fertilizer subsidies over 4 financial cycles." },
      { name: "Customer Engagement", category: "Domain", score: 85, description: "In-person liaison with over 300 regional wholesale distributors and local farmers of Rupandehi." },
      { name: "Excel & Spreadsheet Modeling", category: "Technical", score: 65, description: "Experienced in basic VLOOKUPs, pivot charts, and inventory alerts." },
      { name: "Analytical Thinking", category: "Meta-Skill", score: 78, description: "Spotting regional purchasing anomalies based on dynamic high/low crop seasons." },
      { name: "Database Systems (SQL)", category: "Technical", score: 30, description: "Needs training in writing standard SELECT queries, joins, and relational keys." }
    ],
    talentGraph: {
      summary: "Srijana shows exceptional potential for operations digitization. Her deep familiarity with Rupandehi's agricultural ledger logic means she already understands raw transactional dependencies; this is the core of SQL database structures.",
      nodes: [
        { id: "ledger", label: "Paper Ledgers & Subsidies", category: "Origin Expertise", weight: 85 },
        { id: "excel", label: "Excel & Data Organization", category: "Transferable Skill", weight: 65 },
        { id: "sql", label: "SQL & Relational Databases", category: "Target competency", weight: 30 },
        { id: "subsidy", label: "Nepali Agricultural Supply Systems", category: "Domain Knowledge", weight: 80 }
      ],
      links: [
        { source: "ledger", target: "sql", reason: "Ledger categories translate directly into conceptual relational SQL tables consisting of ID keys, stock, and prices." },
        { source: "excel", target: "sql", reason: "Using spreadsheet cells matches perfectly to querying data rows and defining tabular filters." }
      ]
    },
    skillGaps: [
      { skillName: "SQL Database Querying (MySQL/Postgraduate)", userLevel: 30, marketDemand: 88, description: "Extracting transaction data, calculating summaries, and performing data joins.", estimatedHoursToBridge: 35 },
      { skillName: "Dashboard Visualization (Tableau/Power BI)", userLevel: 20, marketDemand: 82, description: "Creating charts that demonstrate monthly commercial outputs and retail trends.", estimatedHoursToBridge: 25 },
      { skillName: "Modern Digital CRM Systems (Salesforce/HubSpot)", userLevel: 40, marketDemand: 70, description: "Managing customer lists, status tagging, and cold leads systematically.", estimatedHoursToBridge: 15 }
    ],
    roadmap: [
      {
        id: 1,
        milestone: "Excel-to-SQL Conceptual Integration",
        timeBound: "Weeks 1-3 (25 Hours)",
        actions: [
          "Complete free SQL interactive courses online (SQLZoo or Khan Academy).",
          "Practice writing basic SELECT, JOIN, and GROUP BY statements using agro-subsidies datasets."
        ],
        resources: [
          { name: "SQLZoo Interactive Query Training", url: "https://sqlzoo.net", platform: "SQLZoo" },
          { name: "Intro to SQL Databases", url: "https://www.khanacademy.org", platform: "Khan Academy" }
        ]
      },
      {
        id: 2,
        milestone: "Data Visualization & Dashboard Deployment",
        timeBound: "Weeks 4-6 (20 Hours)",
        actions: [
          "Create a Google Looker Studio dashboard of local Butwal crop purchase histories to show-case your skills.",
          "Host the visual dashboard publicly or share via custom portfolio."
        ],
        resources: [
          { name: "Google Looker Studio Tutorial Guide", url: "https://support.google.com/lookerstudio", platform: "Google Help" }
        ]
      },
      {
        id: 3,
        milestone: "Local Enterprise Onboarding",
        timeBound: "Weeks 7-8",
        actions: [
          "Apply to modern wholesale logistics firms operating in the Lumbini Corridor.",
          "Demonstrate data entry accuracy using custom spreadsheets."
        ],
        resources: [
          { name: "Butwal Chamber of Commerce and Industry Bulletin", url: "#", platform: "BCCI Nepal" }
        ]
      }
    ],
    matches: [
      {
        id: "m-3",
        type: "Job",
        title: "Digital Inventory Coordinator",
        anonymousEmployer: "Regional Wholesale Distribution Hub, Lumbini Highway Corridor",
        location: "Siddharthanagar (Bhairahawa), Near Butwal",
        matchScore: 82,
        matchingSkills: ["Data Archival & Auditing", "Customer Engagement", "Excel & Spreadsheet Modeling"],
        gapSkills: ["SQL Database Querying"],
        compensation: "NPR 30,000 - 38,000 / month",
        relevanceExplanation: "This company is modernizing their supply tracking systems. They strongly value Srijana's exact cooperative ledger training because she already understands the physical inventory loops, meaning minimal operational coaching."
      },
      {
        id: "m-4",
        type: "Internship",
        title: "Business Analyst Trainee",
        anonymousEmployer: "Tech-Enabled Agri-Tech FinTech Startup",
        location: "Remote (KTM / Butwal Hub)",
        matchScore: 76,
        matchingSkills: ["Data Archival & Auditing", "Analytical Thinking"],
        gapSkills: ["Dashboard Visualization", "SQL Database Querying"],
        compensation: "NPR 18,000 / month stipend",
        relevanceExplanation: "A trainee role focusing on mapping traditional Nepali farming metrics into database items. Offers professional tutoring on active SQL and Power BI workflows."
      }
    ]
  },
  "self-taught-tech-pivot": {
    name: "Sunil Ghimire",
    currentTitle: "Self-Taught Tech Enthusiast & High School Graduate",
    targetRole: "Junior Frontend Developer (React / JavaScript)",
    pivotAnalysis: {
      isPivot: false,
      logic: "Acquiring industrial digital placement directly. Moving self-taught algorithmic hobbies, online HTML projects, and small personal github repos into certified commercial UI layouts. Leverages deep focus on logic and modern state patterns.",
      transferableStrengths: [
        "Hobbyist Python/C++ scripts -> Robust Frontend JS Engineering",
        "Personal GitHub templates -> Enterprise React Components",
        "Online Challenge Repos -> Modern Collaborative Git Pipelines"
      ]
    },
    competencies: [
      { name: "Core JavaScript (ES6+)", category: "Technical", score: 70, description: "Solid grasp of asynchronous calls, local array manipulations, and DOM event handling." },
      { name: "UI Styling & CSS (Tailwind)", category: "Technical", score: 60, description: "Able to build responsive mobile layouts; occasionally struggles with customized flex grid behaviors." },
      { name: "Collaborative Git Pipelines", category: "Transferable", score: 50, description: "Understands pull requests, branches, and merges; needs experience with enterprise branch protections." },
      { name: "Self-Regulated Learning", category: "Meta-Skill", score: 92, description: "Completing 3 comprehensive bootcamps off free public data networks inside a single year." },
      { name: "State Managers (Redux/Zustand)", category: "Technical", score: 40, description: "Requires practical experience integrating scalable stores." }
    ],
    talentGraph: {
      summary: "Sunil has robust algorithmic drive. Lacks institutional certifications, but demonstrates exceptional potential in pixel-perfect styling. Moving his focus to production-ready design practices is key.",
      nodes: [
        { id: "github", label: "Personal Repo Prototypes", category: "Origin Expertise", weight: 75 },
        { id: "react", label: "React Functional Paradigms", category: "Target competency", weight: 65 },
        { id: "tailwind", label: "Responsive CSS Frameworks", category: "Transferable Skill", weight: 60 },
        { id: "enterprise", label: "Production APIs & State Stores", category: "Required Skill", weight: 40 }
      ],
      links: [
        { source: "github", target: "react", reason: "Turning loose scripts into reusable, structured JSX components with optimal hooks usage." },
        { source: "tailwind", target: "react", reason: "Style configuration in Tailwind is the absolute design standard for modern React teams." }
      ]
    },
    skillGaps: [
      { skillName: "React State Management (Zustand or Context API)", userLevel: 40, marketDemand: 86, description: "Maintaining multi-page states, user session keys, and cart arrays cleanly.", estimatedHoursToBridge: 25 },
      { skillName: "REST API Integration & Axios Error States", userLevel: 55, marketDemand: 90, description: "Gracefully handling slow server ping rates, network re-connect states, and JSON payloads.", estimatedHoursToBridge: 15 },
      { skillName: "Writing Automated Unit Tests (React Testing Library / Vitest)", userLevel: 15, marketDemand: 70, description: "Ensuring code doesn't break during server builds.", estimatedHoursToBridge: 30 }
    ],
    roadmap: [
      {
        id: 1,
        milestone: "Advanced Custom Hook Architecture",
        timeBound: "Weeks 1-2 (20 Hours)",
        actions: [
          "Complete freeCodeCamp React Mastery courses.",
          "Build 3 small mini-apps focusing entirely on custom fetch hooks and fetch caching."
        ],
        resources: [
          { name: "freeCodeCamp React Course 12-Hour Certification", url: "https://www.freecodecamp.org", platform: "freeCodeCamp" },
          { name: "React official custom hooks handbook", url: "https://react.dev", platform: "React Team Docs" }
        ]
      },
      {
        id: 2,
        milestone: "Build and Deploy a Live Real-Time Portfolio",
        timeBound: "Weeks 3-4 (30 Hours)",
        actions: [
          "Create a high-contrast React portfolio featuring clean routing, modular folders, and proper responsive padding.",
          "Deploy it to vercel/netfliy and verify with speed analyzer dashboards."
        ],
        resources: [
          { name: "Frontend Mentor Design Challenges", url: "https://www.frontendmentor.io", platform: "Frontend Mentor" }
        ]
      },
      {
        id: 3,
        milestone: "Butwal Tech Internship Match Flow",
        timeBound: "Week 5",
        actions: [
          "Request a free mentorship session at Lumbini IT community meetups.",
          "Submit this Skills Map to regional startups via blind recruitment pipelines."
        ],
        resources: [
          { name: "Butwal Tech Developers Telegram Community Meetups", url: "#", platform: "Local Community Portal" }
        ]
      }
    ],
    matches: [
      {
        id: "m-5",
        type: "Internship",
        title: "Frontend Developer Intern",
        anonymousEmployer: "Pioneering Software Agency in Sukhanagar, Butwal",
        location: "Sukhanagar, Butwal",
        matchScore: 88,
        matchingSkills: ["Core JavaScript (ES6+)", "UI Styling & CSS (Tailwind)", "Self-Regulated Learning"],
        gapSkills: ["React State Management"],
        compensation: "NPR 15,000 / month (Paid)",
        relevanceExplanation: "This agency does not look at high school/university degree papers. They operate on standard GitHub assessments. Sunil excels here because his core JS logic ranks in the top 20% of self-taught developers, and they support mentored skill-ups on state stores."
      },
      {
        id: "m-6",
        type: "Hackathon",
        title: "Lumbini Provincial Smart Cities Hackathon",
        anonymousEmployer: "Butwal Municipality Digital Youth Council",
        location: "Kantipath, Butwal",
        matchScore: 92,
        matchingSkills: ["UI Styling & CSS (Tailwind)", "Core JavaScript (ES6+)", "Self-Regulated Learning"],
        gapSkills: ["Writing Automated Unit Tests"],
        compensation: "NPR 100,000 Team Grand Prize",
        relevanceExplanation: "Hackathons are the absolute best unbiased matching venue. Emphasizes agility, prototyping, and fast self-regulated work. Perfect setting for Sunil to meet team partners and local tech employers."
      }
    ]
  }
};


// Main endpoint for analyzing resume text via Gemini API
async function startServer() {
  const app = express();
  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Future skills suggestion and curriculum recommendations endpoint
  app.post("/api/future-skills-suggest", async (req, res) => {
    const { interestedSkill, background } = req.body;
    const skill = interestedSkill || "Agri-Tech Smart Farming";
    const bg = background || "General Agriculture";

    const defaultSuggestions = {
      interestedSkill: skill,
      marketOutlook: "The demand for modern digitized skills is skyrocketing in Butwal-Rupandehi following the expansion of the Lumbini Bypass Corridor and local logistics upgrades. Smart implementations will see a 40% rise in modern infrastructure projects over the next five years.",
      municipalRecommendations: [
        "Create dedicated physical testing labs with modern IoT sensors and smart solar meter grids at CTEVT Butwal centers.",
        "Partner with local Rupandehi businesses and agricultural cooperatives to provide fully-paid 4-week field apprenticeships.",
        "Sponsor international micro-credentials from systems like Coursera and edX to eliminate financial barriers completely."
      ],
      learnerRoadmap: [
        { step: 1, title: "Acquire Foundational Tech Literacy", description: "Follow free online bootcamps and local youth council community seminars on agricultural sensors." },
        { step: 2, title: "Simulate & Draft local IoT arrays", description: "Practice by draft-modeling mock sensor layouts or crop logs using spreadsheets." },
        { step: 3, title: "Register for Municipal CTEVT Vouchers", description: "Get physical module certification guides and present credentials at Ward offices for direct study support." }
      ]
    };

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
      console.log("No GEMINI_API_KEY detected in env for future advisor, returning simulated analysis data...");
      return res.json({
        success: true,
        isSimulated: true,
        data: defaultSuggestions
      });
    }

    try {
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const prompt = `Formulate an advanced, Skills-based labor market advisory for the skill "${skill}" matching an individual from a background of "${bg}".
      The analysis is localized in Butwal, Rupandehi, Nepal, inspired by the Anytime for Nepal newly framework active labor/skills transition policies.
      
      We want to know:
      1. What is the localized 5-year outlook for this skill in Rupandehi / Lumbini corridor?
      2. what we need to implement in our skill/education programs for future uses? (What Butwal municipality & local training providers must implement/provide in their training structures, physical labs, or public curriculum to meet future requirements?)
      3. An actionable 3-step learning roadmap for the individual to prepare today.

      Provide your response in a single structural JSON object matching this schema. Avoid any extra wrapper keys like markdown codes:
      {
        "interestedSkill": "The evaluated skill name",
        "marketOutlook": "A detailed 3-sentence predictive analysis of this capability's growth potential and applications in Lumbini / Butwal.",
        "municipalRecommendations": [
          "Actionable recommendation 1 for what the municipality MUST implement in public education/courses or setups to support this",
          "Actionable recommendation 2 pointing to physical labs, subsidies, or local employer ties",
          "Actionable recommendation 3 for systemic CTEVT/curriculum improvement"
        ],
        "learnerRoadmap": [
          {
            "step": 1,
            "title": "Short title",
            "description": "Actionable instructions"
          },
          {
            "step": 2,
            "title": "Short title",
            "description": "Actionable instructions"
          },
          {
            "step": 3,
            "title": "Short title",
            "description": "Actionable instructions"
          }
        ]
      }`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              interestedSkill: { type: Type.STRING },
              marketOutlook: { type: Type.STRING },
              municipalRecommendations: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              learnerRoadmap: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    step: { type: Type.INTEGER },
                    title: { type: Type.STRING },
                    description: { type: Type.STRING }
                  },
                  required: ["step", "title", "description"]
                }
              }
            },
            required: ["interestedSkill", "marketOutlook", "municipalRecommendations", "learnerRoadmap"]
          }
        }
      });

      const text = response.text;
      if (!text) {
        throw new Error("Empty response from Gemini API");
      }

      const parsedJSON = JSON.parse(text.trim());
      return res.json({
        success: true,
        isSimulated: false,
        data: parsedJSON
      });

    } catch (e: any) {
      console.error("Gemini future recommendation API failed: ", e);
      return res.status(500).json({
        success: false,
        error: e?.message || "Failed to get future recommendation",
        data: defaultSuggestions
      });
    }
  });

  // Future-Proofing Industry Report generation using Gemini API
  app.post("/api/generate-future-proofing-report", async (req, res) => {
    const { sector } = req.body;
    const targetSector = sector || "Agri-Tech & Smart Irrigation";

    const defaultReport = {
      sectorName: targetSector,
      resilienceScore: 42,
      globalTrend: "Accelerating integration of machine-learning models for precision soil monitoring alongside the rapid miniaturization and distribution of solar-powered IoT micro-controllers.",
      localContextGaps: "Butwal currently relies heavily on manual tube-well extraction and unstructured pesticide spraying, with minimal telemetry standards at local cooperatives and lack of testing yards at the regional CTEVT colleges.",
      recommendedUpgrades: [
        {
          upgradeTitle: "Establish Municipal IoT Precision Playgrounds",
          impact: "Critical Priority",
          description: "Build shared localized soil testbeds at Ward-level cooperatives equipped with digital moisture sensors, accessible for real-time practice by local youth registries."
        },
        {
          upgradeTitle: "Initiate Solar Pump Subsidy & Cabling Vouchers",
          impact: "High Priority",
          description: "Transition traditional diesel pump veterans into solar operation coordinators, backing them with fully subsidized 30-hour solar grid-sync programs."
        },
        {
          upgradeTitle: "Launch PostgreSQL Agronomic Cooperative Databases",
          impact: "Medium Priority",
          description: "Partner with regional software colleges to replace physical ledgers with free relational database courses for rural administrative clerks."
        }
      ],
      emergingJobs: [
        {
          title: "Agri-Tech IoT Sensor Dispatcher",
          skillsRequired: "Micro-controller assembly, basic local network telemetry, soil nitrogen understanding",
          salaryOutlook: "NRs. 45,000 - 65,000 / month (High emerging potential)"
        },
        {
          title: "Solar Irrigation Supervisor",
          skillsRequired: "Inverter synchronization, battery cycle monitoring, low-voltage field safety",
          salaryOutlook: "NRs. 50,000 - 75,000 / month (Growing local market)"
        },
        {
          title: "Rural Cooperative Ledger Custodian",
          skillsRequired: "Relational database querying, digital security, audit tracking, data-entry systems",
          salaryOutlook: "NRs. 35,005 - 47,000 / month (Immediate transitional requirement)"
        }
      ]
    };

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
      console.log("No GEMINI_API_KEY found, fallback to extremely detailed simulated industry proofing report...");
      return res.json({
        success: true,
        isSimulated: true,
        data: defaultReport
      });
    }

    try {
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const prompt = `Establish a deep 'Future-Proofing' sector workforce analysis for the industry sector "${targetSector}" localized in Butwal, Rupandehi, Nepal.
      We require a visionary but practical Anytime for Nepal newly framework active transition outlook, linking global tech-shifts to high-impact municipal implementation recommendations.

      Evaluate:
      1. sectorName: The exact selected sector
      2. resilienceScore: Integer between 0 and 100, representing Butwal's current workforce readiness for upcoming technologies in this space
      3. globalTrend: 1-2 powerful sentences on how global technical/automation trends are redirecting this industry sector
      4. localContextGaps: 1-2 detailed sentences highlighting the actual physical or skills gaps within Rupandehi District/Lumbini Zone for this sector
      5. recommendedUpgrades: A list of exactly 3 distinct public-sector training or sandbox program upgrades that Butwal Municipality and local training institutes (e.g. CTEVT) MUST implement for future uses
      6. emergingJobs: Exactly 3 future-proof job roles that will arise as local companies upgrade, with the main skills needed and estimated localized monthly salary outlook in Nepalese Rupees (NRs)

      Format your response strictly as a single JSON object matching this schema. Avoid any extra wrapper formatting tags:
      {
        "sectorName": "Selected Sector",
        "resilienceScore": 45,
        "globalTrend": "Detailed description of global tech redirection",
        "localContextGaps": "Details of regional infrastructure or skill gaps in Butwal",
        "recommendedUpgrades": [
          {
            "upgradeTitle": "Public upgrade program title (e.g. IoT cooperative testing lab)",
            "impact": "Critical Priority / High Priority / Medium Priority",
            "description": "What we must implement/provide in free public training formats to prepare the local workforce"
          }
        ],
        "emergingJobs": [
          {
            "title": "Specific job title",
            "skillsRequired": "Key competencies required",
            "salaryOutlook": "Localized salary range in NRs / month"
          }
        ]
      }`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              sectorName: { type: Type.STRING },
              resilienceScore: { type: Type.INTEGER },
              globalTrend: { type: Type.STRING },
              localContextGaps: { type: Type.STRING },
              recommendedUpgrades: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    upgradeTitle: { type: Type.STRING },
                    impact: { type: Type.STRING },
                    description: { type: Type.STRING }
                  },
                  required: ["upgradeTitle", "impact", "description"]
                }
              },
              emergingJobs: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    skillsRequired: { type: Type.STRING },
                    salaryOutlook: { type: Type.STRING }
                  },
                  required: ["title", "skillsRequired", "salaryOutlook"]
                }
              }
            },
            required: ["sectorName", "resilienceScore", "globalTrend", "localContextGaps", "recommendedUpgrades", "emergingJobs"]
          }
        }
      });

      const text = response.text;
      if (!text) {
        throw new Error("No text output received from Gemini API");
      }

      const parsedJSON = JSON.parse(text.trim());
      return res.json({
        success: true,
        isSimulated: false,
        data: parsedJSON
      });

    } catch (err: any) {
      console.error("Gemini Future-Proofing Report generation error:", err);
      return res.status(500).json({
        success: false,
        error: err?.message || "Failed to generate report",
        data: defaultReport
      });
    }
  });

  // Action loop endpoint to handle custom resume submissions or preselected profiles
  app.post("/api/analyze-profile", async (req, res) => {
    const { resumeText, githubUser, targetCareer, profilePresetKey } = req.body;

    // 1. If a pre-packaged profile template is requested, serve it instantly for incredible user experience
    if (profilePresetKey && DEMO_PROFILES[profilePresetKey]) {
      return res.json({
        success: true,
        isSimulated: false,
        data: DEMO_PROFILES[profilePresetKey]
      });
    }

    // 2. Check if the user is submitting a custom resume
    const userText = resumeText || "";
    const target = targetCareer || "Web Developer or Digital System Specialist";
    const githubInfo = githubUser ? `GitHub: ${githubUser}` : "No GitHub provided";

    // Standard fallback simulation in case the API key is not configured or fails
    const defaultSimulationData = {
      name: "Custom Applicant",
      currentTitle: "Self-Submitted Profile",
      targetRole: target,
      pivotAnalysis: {
        isPivot: true,
        logic: `Pivoting to ${target} mapped under Butwal's skills initiative. Competencies extracted show a positive alignment based on transferable core tasks.`,
        transferableStrengths: [
          "General coordination translates to digital task prioritization",
          "Local context understanding translates to regional audience optimization",
          "Technical aptitude translates to rapid tool adaptation"
        ]
      },
      competencies: [
        { name: "Digital Literacy & Logic", category: "Technical", score: 65, description: "Ability to grasp computer applications and logical steps." },
        { name: "Active Communication", category: "Transferable", score: 80, description: "Delivering information clearly across multiple cohorts." },
        { name: "Local Policy Knowledge", category: "Domain", score: 75, description: "Understanding the Lumbini regional logistics and regulatory setup." },
        { name: "Adaptive Learning", category: "Meta-Skill", score: 85, description: "Ability to acquire new skills under changing conditions." }
      ],
      talentGraph: {
        summary: "Applicant possesses a healthy foundation of transferable skills which provide a 70% baseline for digital career pivots.",
        nodes: [
          { id: "core", label: "Custom Skill Inputs", category: "Origin Expertise", weight: 70 },
          { id: "transfer", label: "Active Project Operations", category: "Transferable Skill", weight: 80 },
          { id: "target", label: `${target} Base`, category: "Target competency", weight: 45 }
        ],
        links: [
          { source: "core", target: "target", reason: "Your basic skills align to the analytical tasks required for this digital role." }
        ]
      },
      skillGaps: [
        { skillName: "Technical Tool Stack & Frameworks", userLevel: 30, marketDemand: 85, description: "Knowledge of modern production tools relevant to the target career.", estimatedHoursToBridge: 40 },
        { skillName: "Structured Project Systems", userLevel: 45, marketDemand: 75, description: "Familiarity with team workflows like Agile, Scrum, and Jira.", estimatedHoursToBridge: 20 }
      ],
      roadmap: [
        {
          id: 1,
          milestone: "Acquire Core Tech Foundations",
          timeBound: "Weeks 1-4",
          actions: [
            "Enroll in recommended free online curriculums for the target stack.",
            "Write basic syntax guides or spreadsheets to test logic."
          ],
          resources: [
            { name: "freeCodeCamp Digital Skills Certification", url: "https://www.freecodecamp.org", platform: "freeCodeCamp" }
          ]
        },
        {
          id: 2,
          milestone: "Build Practical Portfolio Prototypes",
          timeBound: "Weeks 5-8",
          actions: [
            "Complete 3 standard project cases illustrating the extracted competencies.",
            "Review with regional mentors through local youth councils."
          ],
          resources: [
            { name: "Lumbini Community Dev Hubs", url: "#", platform: "Hub Nepal" }
          ]
        },
        {
          id: 3,
          milestone: "Apply to Neutral Placement Programs",
          timeBound: "Weeks 9-10",
          actions: [
            "Submit competency portfolio logs to verified blind internship listings."
          ],
          resources: [
            { name: "Mayor's Skills-First Program Registry", url: "#", platform: "Platform Services" }
          ]
        }
      ],
      matches: [
        {
          id: "m-custom-1",
          type: "Internship",
          title: `Junior ${target} Intern`,
          anonymousEmployer: "Regional Enterprise Portal, Rupandehi",
          location: "Butwal, Nepal",
          matchScore: 80,
          matchingSkills: ["Active Communication", "Adaptive Learning"],
          gapSkills: ["Technical Tool Stack & Frameworks"],
          compensation: "NPR 18,000 / month stipend",
          relevanceExplanation: "This position is designed specifically to onboard local talents with excellent meta-skills who can quickly catch up on physical tool gaps."
        }
      ]
    };

    // 3. Try using the live Gemini API if GEMINI_API_KEY is defined
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
      console.log("No GEMINI_API_KEY detected in env, returning simulated analysis data...");
      // Enhance default simulation based on target
      const enhancedSim = { ...defaultSimulationData };
      enhancedSim.targetRole = target;
      if (resumeText && resumeText.trim().length > 10) {
        // Simple procedural name extraction
        const parsedName = resumeText.match(/Name:\s*([^\n\r]+)/i) || resumeText.match(/^([A-Z][a-z]+ [A-Z][a-z]+)/);
        if (parsedName) {
          enhancedSim.name = parsedName[1].trim();
        }
      }
      return res.json({
        success: true,
        isSimulated: true, // Mark as simulated so frontend can show a helpful note to add their API Key
        data: enhancedSim
      });
    }

    try {
      // Lazy initialization of Gemini API
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      console.log(`Analyzing customized profile for ${target} using Gemini...`);

      const prompt = `Analyze this applicant's resume/profile content to map their competencies, evaluate transferable skills for their target role of "${target}", run a skills gap analysis, generate a 3-step actionable roadmap, suggest 2 or 3 unbiased opportunities in Nepal (specifically favoring Butwal/Lumbini/remote), and formulate a Capability Map (Nodes and links).
      
      Applicant Data provided:
      ${userText}
      ${githubInfo}
      
      Target Career Path Chosen: ${target}

      Strict Objective: 
      Transform credentials-based background into a modern skills-based talent profile inspired by the Anytime for Nepal newly framework policies. Find the underlying transferable capability (e.g., manual retail inventory matches database management; security or kiln-handling aligns with physical energy project coordination and safety rules; teacher maps to instructional designer and HR trainer).

      Provide your response in a single structural JSON object matching this schema. Avoid any extra wrapper keys like markdown codes:
      {
        "name": "Applicant's identified name or 'Butwal Aspirant'",
        "currentTitle": "Brief title summarizing their current skills/background",
        "targetRole": "The targeted modern skill-based role",
        "pivotAnalysis": {
          "isPivot": true/false (whether this requires transitioning between sectors),
          "logic": "Clear professional explanation of the transferable skills connecting their past background to their dream job",
          "transferableStrengths": ["Detailed mapping 1 (e.g. Traditional Ledger -> SQL relations)", "Detailed mapping 2", "Detailed mapping 3"]
        },
        "competencies": [
          {
            "name": "Name of extracted capability",
            "category": "Technical" or "Domain" or "Transferable" or "Meta-Skill",
            "score": Integer between 20 and 95 (competency score),
            "description": "How this skill is shown in their work or projects"
          }
        ],
        "talentGraph": {
          "summary": "Short 2-sentence visual reading of their transferable graph",
          "nodes": [
            { "id": "node-1", "label": "Label name of competency", "category": "Origin Expertise" or "Transferable Skill" or "Target competency" or "Required Skill", "weight": Integer between 30 and 100 }
          ],
          "links": [
            { "source": "node-1", "target": "node-2", "reason": " unbiasing logical connection reason" }
          ]
        },
        "skillGaps": [
          {
            "skillName": "The required skill to bridge",
            "userLevel": Current Integer level 0 to 100,
            "marketDemand": Market demand Integer 0 to 100,
            "description": "What they lack and why the local Butwal market demands this",
            "estimatedHoursToBridge": Number of hours needed to bridge this gap
          }
        ],
        "roadmap": [
          {
            "id": 1,
            "milestone": "Name of phase 1 milestone",
            "timeBound": "Specific timeframe (e.g. Weeks 1-4, Month 1)",
            "actions": ["Concrete actionable item A", "Concrete actionable item B"],
            "resources": [
              { "name": "Resource name", "url": "URL or page label", "platform": "Platform provider details" }
            ]
          }
        ],
        "matches": [
          {
            "id": "match-uuid",
            "type": "Job" or "Internship" or "Hackathon",
            "title": "Anonymous Role Title to eradicate credential bias (e.g., Junior Cloud Integration Associate)",
            "anonymousEmployer": "Anonymized company (e.g., Lumbini Hydropower Development, NeoFintech Startup)",
            "location": "Localized within Butwal Ward or Region, Nepal",
            "matchScore": Match score integer between 60 and 98 based strictly on skill overlap,
            "matchingSkills": ["Extracted skill matched"],
            "gapSkills": ["Remaining gap skills"],
            "compensation": "Expected compensation or stipend info in NPR",
            "relevanceExplanation": "Clear unbiased breakdown explaining why their core competencies match 100% of the operational requirements."
          }
        ]
      }`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              currentTitle: { type: Type.STRING },
              targetRole: { type: Type.STRING },
              pivotAnalysis: {
                type: Type.OBJECT,
                properties: {
                  isPivot: { type: Type.BOOLEAN },
                  logic: { type: Type.STRING },
                  transferableStrengths: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  }
                },
                required: ["isPivot", "logic", "transferableStrengths"]
              },
              competencies: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    category: { type: Type.STRING },
                    score: { type: Type.INTEGER },
                    description: { type: Type.STRING }
                  },
                  required: ["name", "category", "score", "description"]
                }
              },
              talentGraph: {
                type: Type.OBJECT,
                properties: {
                  summary: { type: Type.STRING },
                  nodes: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        label: { type: Type.STRING },
                        category: { type: Type.STRING },
                        weight: { type: Type.INTEGER }
                      },
                      required: ["id", "label", "category", "weight"]
                    }
                  },
                  links: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        source: { type: Type.STRING },
                        target: { type: Type.STRING },
                        reason: { type: Type.STRING }
                      },
                      required: ["source", "target", "reason"]
                    }
                  }
                },
                required: ["summary", "nodes", "links"]
              },
              skillGaps: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    skillName: { type: Type.STRING },
                    userLevel: { type: Type.INTEGER },
                    marketDemand: { type: Type.INTEGER },
                    description: { type: Type.STRING },
                    estimatedHoursToBridge: { type: Type.INTEGER }
                  },
                  required: ["skillName", "userLevel", "marketDemand", "description", "estimatedHoursToBridge"]
                }
              },
              roadmap: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.INTEGER },
                    milestone: { type: Type.STRING },
                    timeBound: { type: Type.STRING },
                    actions: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING }
                    },
                    resources: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          name: { type: Type.STRING },
                          url: { type: Type.STRING },
                          platform: { type: Type.STRING }
                        },
                        required: ["name", "url", "platform"]
                      }
                    }
                  },
                  required: ["id", "milestone", "timeBound", "actions", "resources"]
                }
              },
              matches: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    type: { type: Type.STRING },
                    title: { type: Type.STRING },
                    anonymousEmployer: { type: Type.STRING },
                    location: { type: Type.STRING },
                    matchScore: { type: Type.INTEGER },
                    matchingSkills: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING }
                    },
                    gapSkills: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING }
                    },
                    compensation: { type: Type.STRING },
                    relevanceExplanation: { type: Type.STRING }
                  },
                  required: [
                    "id", "type", "title", "anonymousEmployer", "location", 
                    "matchScore", "matchingSkills", "gapSkills", "compensation", "relevanceExplanation"
                  ]
                }
              }
            },
            required: [
              "name", "currentTitle", "targetRole", "pivotAnalysis", 
              "competencies", "talentGraph", "skillGaps", "roadmap", "matches"
            ]
          }
        }
      });

      const text = response.text;
      if (!text) {
        throw new Error("Empty response received from Gemini API");
      }

      const parsedJSON = JSON.parse(text.trim());
      return res.json({
        success: true,
        isSimulated: false,
        data: parsedJSON
      });

    } catch (e: any) {
      console.error("Gemini API execution error: ", e);
      return res.status(500).json({
        success: false,
        error: e?.message || "Failed to parse resume.",
        data: defaultSimulationData
      });
    }
  });

  // Serve static assets in production, otherwise Vite will handle it as middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server launched and listening on http://localhost:${PORT} in ${process.env.NODE_ENV || 'development'} mode.`);
  });
}

startServer().catch((e) => {
  console.error("Failed to start server: ", e);
});
