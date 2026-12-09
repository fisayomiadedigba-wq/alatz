import { describe, it, expect } from "vitest";
import {
  isAlertExpired,
  filterExpiredAlerts,
  getTimeUntilExpiry,
  formatTimeRemaining,
  calculateExpiryTime,
} from "../alertUtils";
import type { AlertItem } from "../../types/alert";

describe("alertUtils", () => {
  describe("isAlertExpired", () => {
    it("returns false for alerts without expiry", () => {
      const alert: AlertItem = {
        id: "test-1",
        tab: "BOARD",
        category: "JOB",
        title: "Test",
        summary: "Test",
        zone: "Ikeja",
        landmark: "Test",
        coordinates: { lat: 6.5, lng: 3.4 },
        sourceName: "Test",
        isVerified: true,
        isPinned: false,
        createdAt: new Date().toISOString(),
        feedback: { stillHappeningCount: 0, clearedCount: 0, flagCount: 0 },
      };
      expect(isAlertExpired(alert)).toBe(false);
    });

    it("returns false for alerts with future expiry", () => {
      const alert: AlertItem = {
        id: "test-1",
        tab: "RADAR",
        category: "TRAFFIC",
        title: "Test",
        summary: "Test",
        zone: "Ikeja",
        landmark: "Test",
        coordinates: { lat: 6.5, lng: 3.4 },
        sourceName: "Test",
        isVerified: true,
        isPinned: false,
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
        feedback: { stillHappeningCount: 0, clearedCount: 0, flagCount: 0 },
      };
      expect(isAlertExpired(alert)).toBe(false);
    });

    it("returns true for expired alerts", () => {
      const alert: AlertItem = {
        id: "test-1",
        tab: "RADAR",
        category: "TRAFFIC",
        title: "Test",
        summary: "Test",
        zone: "Ikeja",
        landmark: "Test",
        coordinates: { lat: 6.5, lng: 3.4 },
        sourceName: "Test",
        isVerified: true,
        isPinned: false,
        createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
        expiresAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
        feedback: { stillHappeningCount: 0, clearedCount: 0, flagCount: 0 },
      };
      expect(isAlertExpired(alert)).toBe(true);
    });
  });

  describe("filterExpiredAlerts", () => {
    it("filters out expired alerts", () => {
      const alerts: AlertItem[] = [
        {
          id: "test-1",
          tab: "RADAR",
          category: "TRAFFIC",
          title: "Active",
          summary: "Test",
          zone: "Ikeja",
          landmark: "Test",
          coordinates: { lat: 6.5, lng: 3.4 },
          sourceName: "Test",
          isVerified: true,
          isPinned: false,
          createdAt: new Date().toISOString(),
          expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
          feedback: { stillHappeningCount: 0, clearedCount: 0, flagCount: 0 },
        },
        {
          id: "test-2",
          tab: "RADAR",
          category: "TRAFFIC",
          title: "Expired",
          summary: "Test",
          zone: "Ikeja",
          landmark: "Test",
          coordinates: { lat: 6.5, lng: 3.4 },
          sourceName: "Test",
          isVerified: true,
          isPinned: false,
          createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
          expiresAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
          feedback: { stillHappeningCount: 0, clearedCount: 0, flagCount: 0 },
        },
      ];

      const filtered = filterExpiredAlerts(alerts);
      expect(filtered).toHaveLength(1);
      expect(filtered[0].title).toBe("Active");
    });
  });

  describe("getTimeUntilExpiry", () => {
    it("returns null for alerts without expiry", () => {
      const alert: AlertItem = {
        id: "test-1",
        tab: "BOARD",
        category: "JOB",
        title: "Test",
        summary: "Test",
        zone: "Ikeja",
        landmark: "Test",
        coordinates: { lat: 6.5, lng: 3.4 },
        sourceName: "Test",
        isVerified: true,
        isPinned: false,
        createdAt: new Date().toISOString(),
        feedback: { stillHappeningCount: 0, clearedCount: 0, flagCount: 0 },
      };
      expect(getTimeUntilExpiry(alert)).toBeNull();
    });

    it("returns minutes remaining for future expiry", () => {
      const alert: AlertItem = {
        id: "test-1",
        tab: "RADAR",
        category: "TRAFFIC",
        title: "Test",
        summary: "Test",
        zone: "Ikeja",
        landmark: "Test",
        coordinates: { lat: 6.5, lng: 3.4 },
        sourceName: "Test",
        isVerified: true,
        isPinned: false,
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
        feedback: { stillHappeningCount: 0, clearedCount: 0, flagCount: 0 },
      };
      expect(getTimeUntilExpiry(alert)).toBe(30);
    });

    it("returns null for expired alerts", () => {
      const alert: AlertItem = {
        id: "test-1",
        tab: "RADAR",
        category: "TRAFFIC",
        title: "Test",
        summary: "Test",
        zone: "Ikeja",
        landmark: "Test",
        coordinates: { lat: 6.5, lng: 3.4 },
        sourceName: "Test",
        isVerified: true,
        isPinned: false,
        createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
        expiresAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
        feedback: { stillHappeningCount: 0, clearedCount: 0, flagCount: 0 },
      };
      expect(getTimeUntilExpiry(alert)).toBeNull();
    });
  });

  describe("formatTimeRemaining", () => {
    it("formats minutes correctly", () => {
      expect(formatTimeRemaining(30)).toBe("30m remaining");
    });

    it("formats hours correctly", () => {
      expect(formatTimeRemaining(90)).toBe("1h 30m remaining");
    });

    it("returns 'No expiry' for null", () => {
      expect(formatTimeRemaining(null)).toBe("No expiry");
    });
  });

  describe("calculateExpiryTime", () => {
    it("returns expiry time for TRAFFIC alerts", () => {
      const expiry = calculateExpiryTime("TRAFFIC");
      expect(expiry).not.toBeNull();
      const expiryDate = new Date(expiry!);
      const now = new Date();
      const diff = expiryDate.getTime() - now.getTime();
      expect(diff).toBeGreaterThan(3 * 60 * 60 * 1000);
      expect(diff).toBeLessThan(5 * 60 * 60 * 1000);
    });

    it("returns null for JOB alerts", () => {
      expect(calculateExpiryTime("JOB")).toBeNull();
    });

    it("returns null for NEWS alerts", () => {
      expect(calculateExpiryTime("NEWS")).toBeNull();
    });
  });
});
