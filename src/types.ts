/**
 * AI Opportunity Intelligence Platform Data Models
 */

export interface CoreCompetency {
  name: string;
  category: 'Technical' | 'Domain' | 'Transferable' | 'Meta-Skill';
  score: number; // 0 to 100
  description: string;
}

export interface CapabilityNode {
  id: string;
  label: string;
  category: string;
  weight: number;
}

export interface CapabilityLink {
  source: string;
  target: string;
  reason: string;
}

export interface TalentGraph {
  nodes: CapabilityNode[];
  links: CapabilityLink[];
  summary: string;
}

export interface SkillGap {
  skillName: string;
  userLevel: number; // 0 to 100
  marketDemand: number; // 0 to 100
  description: string;
  estimatedHoursToBridge: number;
}

export interface RoadmapStep {
  id: number;
  milestone: string;
  timeBound: string; // e.g., "Weeks 1-4"
  actions: string[];
  resources: { name: string; url: string; platform: string }[];
}

export interface NeutralMatch {
  id: string;
  type: 'Job' | 'Internship' | 'Hackathon';
  title: string;
  anonymousEmployer: string; // e.g., "Leading Hydropower Project, Nepal", "FinTech Startup"
  location: string; // e.g., "Butwal Ward-4", "Butwal Sector-A", "Remote Nepal"
  matchScore: number; // e.g. 92
  matchingSkills: string[];
  gapSkills: string[];
  compensation: string;
  relevanceExplanation: string; // unbiased logical reason based purely on competencies
}

export interface ApplicationOutcome {
  matchId: string;
  status: 'Pending' | 'Accepted' | 'Shortlisted' | 'FeedbackReceived';
  employerFeedback?: string;
  skillsUpgraded?: string[];
}

export interface CommunityMetric {
  title: string;
  value: string;
  trend: 'up' | 'down' | 'stable';
  color: string;
}

export interface RefinedRecommendation {
  focusArea: string;
  reason: string;
  suggestedAction: string;
}

export interface IngestionResult {
  name: string;
  currentTitle: string;
  targetRole: string;
  competencies: CoreCompetency[];
  talentGraph: TalentGraph;
  skillGaps: SkillGap[];
  roadmap: RoadmapStep[];
  matches: NeutralMatch[];
  pivotAnalysis: {
    isPivot: boolean;
    logic: string;
    transferableStrengths: string[];
  };
}
