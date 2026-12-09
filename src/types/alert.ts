export type AlertTab = "RADAR" | "BOARD";

export type RadarCategory = "TRAFFIC" | "SECURITY" | "ACCIDENT" | "FIRE";
export type BoardCategory = "JOB" | "NEWS" | "PROMO";

export interface AlertItem {
  id: string;
  tab: AlertTab;
  category: RadarCategory | BoardCategory;
  title: string;
  summary: string;
  zone: string;
  landmark: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  sourceName: string;
  sourceUrl?: string;
  isVerified: boolean;
  isPinned: boolean;
  createdAt: string;
  expiresAt?: string;
  feedback: {
    stillHappeningCount: number;
    clearedCount: number;
    flagCount: number;
  };
}

export interface UserPreferences {
  zone: string;
  radiusKm: number;
  pushRadarEnabled: boolean;
  pushBoardEnabled: boolean;
  savedAlertIds: string[];
}
