/**
 * Zone coordinates for major Nigerian cities
 * Used to detect nearest zone from GPS coordinates
 */
export const ZONE_COORDINATES: Record<string, { lat: number; lng: number }> = {
  "Ikeja": { lat: 6.5965, lng: 3.3421 },
  "Lekki Phase 1": { lat: 6.4474, lng: 3.4723 },
  "Yaba": { lat: 6.5095, lng: 3.3711 },
  "Victoria Island": { lat: 6.4372, lng: 3.408 },
  "Surulere": { lat: 6.494, lng: 3.3524 },
  "Maryland": { lat: 6.5731, lng: 3.3675 },
  "Ajah": { lat: 6.5038, lng: 3.6053 },
  "Ibadan": { lat: 7.4012, lng: 3.9394 },
  "Ikorodu": { lat: 6.5667, lng: 3.6833 },
  "Oshodi": { lat: 6.5551, lng: 3.3418 },
  "Agege": { lat: 6.6189, lng: 3.3315 },
  "Festac": { lat: 6.4712, lng: 3.2789 },
  "Abuja": { lat: 9.0765, lng: 7.3986 },
  "Port Harcourt": { lat: 4.8156, lng: 7.0498 },
  "Kano": { lat: 12.0022, lng: 8.5919 },
  "Enugu": { lat: 6.4418, lng: 7.5026 },
  "Benin City": { lat: 6.335, lng: 5.6037 },
  "Kaduna": { lat: 10.5224, lng: 7.4269 },
};

/**
 * Calculate distance between two coordinates in kilometers using Haversine formula
 */
function calculateDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371; // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Find the nearest zone to given coordinates
 * Returns null if no zone is within 50km
 */
export function findNearestZone(lat: number, lng: number): string | null {
  let nearestZone: string | null = null;
  let minDistance = Infinity;

  for (const [zone, coords] of Object.entries(ZONE_COORDINATES)) {
    const distance = calculateDistance(lat, lng, coords.lat, coords.lng);
    if (distance < minDistance && distance < 50) {
      minDistance = distance;
      nearestZone = zone;
    }
  }

  return nearestZone;
}

/**
 * Get user's current location and detect nearest zone
 */
export async function detectUserZone(): Promise<{ zone: string | null; error?: string }> {
  if (!navigator.geolocation) {
    return { zone: null, error: "Location is not available on this device" };
  }

  return new Promise((resolve) => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const zone = findNearestZone(latitude, longitude);
        resolve({ zone });
      },
      (error) => {
        let errorMessage = "Unable to get your location";
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = "Location permission denied. Please enable location access.";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Location information is unavailable.";
            break;
          case error.TIMEOUT:
            errorMessage = "Location request timed out.";
            break;
        }
        resolve({ zone: null, error: errorMessage });
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  });
}
