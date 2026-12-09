import type { AlertItem } from "../types/alert";

/**
 * Check if an alert has expired based on its expiresAt timestamp
 * Alerts typically expire 3-6 hours after creation for RADAR items
 */
export function isAlertExpired(alert: AlertItem): boolean {
  if (!alert.expiresAt) return false;
  return new Date(alert.expiresAt).getTime() < Date.now();
}

/**
 * Filter out expired alerts from a list
 */
export function filterExpiredAlerts(alerts: AlertItem[]): AlertItem[] {
  return alerts.filter((alert) => !isAlertExpired(alert));
}

/**
 * Get time remaining until an alert expires (in minutes)
 * Returns null if the alert has no expiry or is already expired
 */
export function getTimeUntilExpiry(alert: AlertItem): number | null {
  if (!alert.expiresAt) return null;
  const now = Date.now();
  const expiryTime = new Date(alert.expiresAt).getTime();
  const remaining = expiryTime - now;
  return remaining > 0 ? Math.floor(remaining / 60000) : null;
}

/**
 * Format time remaining in human-readable format
 */
export function formatTimeRemaining(minutes: number | null): string {
  if (minutes === null) return "No expiry";
  if (minutes < 60) return `${minutes}m remaining`;
  const hours = Math.floor(minutes / 60);
  return `${hours}h ${minutes % 60}m remaining`;
}

/**
 * Auto-expiry configuration for different alert categories
 * RADAR alerts: 3-6 hours
 * BOARD alerts: No auto-expiry (they persist until manually removed)
 */
export const EXPIRY_CONFIG = {
  TRAFFIC: 4, // hours
  SECURITY: 6, // hours
  ACCIDENT: 3, // hours
  FIRE: 3, // hours
  JOB: null, // no expiry
  NEWS: null, // no expiry
  PROMO: null, // no expiry
} as const;

/**
 * Calculate expiry time for a new alert based on its category
 */
export function calculateExpiryTime(category: AlertItem["category"]): string | null {
  const hours = EXPIRY_CONFIG[category];
  if (!hours) return null;
  return new Date(Date.now() + hours * 60 * 60 * 1000).toISOString();
}
