export type AlertCategory = "TRAFFIC" | "SECURITY" | "ACCIDENT" | "FIRE" | "WATER" | "POWER" | "JOB" | "NEWS" | "PROMO" | "OTHER";

export interface AlertItem {
  id: string;
  category: AlertCategory;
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
  pushEnabled: boolean;
  savedAlertIds: string[];
  categories: AlertCategory[];
}
