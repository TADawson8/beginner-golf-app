export type ItemKind = 'checkpoint' | 'drill' | 'game' | 'rule' | 'etiquette';

export interface TrackableItem {
  id: string;
  kind: ItemKind;
  title: string;
  summary: string;
  details?: string[];
  targetScore?: string;
}

export interface FocusPart {
  id: string;
  title: string;
  duration?: string;
  goal: string;
  oneCue?: string;
  oneCueDetail?: string;
  items: TrackableItem[];
}

export interface TroubleshootingRow {
  miss: string;
  cause: string;
  fix: string;
}

export interface Session {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  duration: string;
  equipment: string[];
  goldenRule: string;
  parts: FocusPart[];
  troubleshootingTitle: string;
  troubleshooting: TroubleshootingRow[];
}

export interface Stage {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  sessions: Session[];
}

export interface CarryBenchmark {
  club: string;
  loft: string;
  beginnerCarry: string;
  beginnerNote: string;
  intermediateCarry: string;
  intermediateNote: string;
}

export interface BagMilestone {
  id: string;
  club: string;
  loft: string;
  trigger: string;
  details: string;
}

export interface HalfSetClub {
  slot: string;
  club: string;
  loft: string;
  why: string;
  models: string[];
}

export interface SundayBagOption {
  name: string;
  price: string;
  details: string;
  recommended?: boolean;
}

export interface LondonVenue {
  name: string;
  category: 'par3' | 'range' | 'zero-anxiety';
  area: string;
  summary: string;
  highlights: string[];
}

export interface PracticeNote {
  id: string;
  date: string;
  sessionId: string;
  venue?: string;
  ballsOrScore?: string;
  takeaway: string;
  createdAt: string;
  updatedAt: string;
}

export interface PersistedState {
  version: 1;
  completedIds: string[];
  unlockedMilestoneIds: string[];
  notes: PracticeNote[];
}
