# Backend Integration Guide

This document provides comprehensive instructions for connecting the alatz frontend to your backend API.

## Overview

The frontend is designed to work seamlessly with a backend API. It currently uses mock data for development but can be switched to production mode with a single configuration change.

## API Client Structure

The API client is located at `src/lib/api.ts` and provides a structured interface for all backend communication.

### Switching from Mock to Production

1. Open `src/lib/api.ts`
2. Change the `USE_MOCK_DATA` constant from `true` to `false`:
   ```typescript
   const USE_MOCK_DATA = false; // Set to false when backend is ready
   ```
3. Set your API base URL:
   ```typescript
   const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://api.alatz.app/v1";
   ```
4. Create a `.env` file in the project root:
   ```
   VITE_API_BASE_URL=https://your-api-domain.com/v1
   ```

## Required Backend Endpoints

The frontend expects the following API endpoints to be implemented:

### Authentication

#### POST `/auth/login`
Login a user with email/phone or Google token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
// OR
{
  "phone": "+2348000000000",
  "password": "password123"
}
// OR
{
  "googleToken": "google-oauth-token"
}
```

**Response:**
```json
{
  "data": {
    "user": {
      "id": "user-id",
      "name": "John Doe",
      "email": "user@example.com",
      "phone": "+2348000000000",
      "zone": "Ikeja",
      "radiusKm": 5,
      "pushRadarEnabled": true,
      "pushBoardEnabled": false,
      "trustScore": 4.8,
      "reportsCount": 12,
      "helpfulVotes": 86,
      "createdAt": "2025-01-15T10:00:00Z"
    },
    "token": "jwt-token"
  }
}
```

#### POST `/auth/register`
Register a new user.

**Request Body:**
```json
{
  "email": "user@example.com",
  "phone": "+2348000000000",
  "password": "password123",
  "name": "John Doe",
  "zone": "Ikeja",
  "radiusKm": 5
}
```

**Response:**
```json
{
  "data": {
    "success": true
  }
}
```

#### POST `/auth/logout`
Logout the current user (requires authentication).

**Response:**
```json
{
  "data": null
}
```

#### GET `/auth/me`
Get current user details (requires authentication).

**Response:**
```json
{
  "data": {
    "id": "user-id",
    "name": "John Doe",
    "email": "user@example.com",
    "zone": "Ikeja",
    "radiusKm": 5,
    "pushRadarEnabled": true,
    "pushBoardEnabled": false,
    "trustScore": 4.8,
    "reportsCount": 12,
    "helpfulVotes": 86,
    "createdAt": "2025-01-15T10:00:00Z"
  }
}
```

#### PATCH `/user/preferences`
Update user preferences (requires authentication).

**Request Body:**
```json
{
  "zone": "Lekki Phase 1",
  "radiusKm": 10,
  "pushRadarEnabled": false,
  "pushBoardEnabled": true
}
```

**Response:**
```json
{
  "data": {
    "id": "user-id",
    "name": "John Doe",
    "zone": "Lekki Phase 1",
    "radiusKm": 10,
    "pushRadarEnabled": false,
    "pushBoardEnabled": true,
    "trustScore": 4.8,
    "reportsCount": 12,
    "helpfulVotes": 86,
    "createdAt": "2025-01-15T10:00:00Z"
  }
}
```

### Alerts

#### GET `/alerts`
Get filtered list of alerts.

**Query Parameters:**
- `zone` (optional): Filter by zone (e.g., "Ikeja", "Lekki Phase 1")
- `category` (optional): Filter by category (TRAFFIC, SECURITY, ACCIDENT, FIRE, JOB, NEWS, PROMO)
- `tab` (optional): Filter by tab (RADAR, BOARD)
- `limit` (optional): Maximum number of results

**Response:**
```json
{
  "data": [
    {
      "id": "rad-001",
      "tab": "RADAR",
      "category": "TRAFFIC",
      "title": "Heavy gridlock on Third Mainland Bridge",
      "summary": "Slow-moving traffic inward Oworonshoki...",
      "zone": "Yaba",
      "landmark": "Third Mainland Bridge, Adeniji Adele axis",
      "coordinates": { "lat": 6.4698, "lng": 3.3887 },
      "sourceName": "LASTMA / AI Aggregator",
      "sourceUrl": "https://example.com",
      "isVerified": true,
      "isPinned": false,
      "createdAt": "2025-01-15T10:00:00Z",
      "expiresAt": "2025-01-15T14:00:00Z",
      "feedback": {
        "stillHappeningCount": 24,
        "clearedCount": 2,
        "flagCount": 0
      }
    }
  ]
}
```

#### GET `/alerts/:id`
Get a single alert by ID.

**Response:**
```json
{
  "data": {
    "id": "rad-001",
    "tab": "RADAR",
    "category": "TRAFFIC",
    "title": "Heavy gridlock on Third Mainland Bridge",
    "summary": "Slow-moving traffic inward Oworonshoki...",
    "zone": "Yaba",
    "landmark": "Third Mainland Bridge, Adeniji Adele axis",
    "coordinates": { "lat": 6.4698, "lng": 3.3887 },
    "sourceName": "LASTMA / AI Aggregator",
    "sourceUrl": "https://example.com",
    "isVerified": true,
    "isPinned": false,
    "createdAt": "2025-01-15T10:00:00Z",
    "expiresAt": "2025-01-15T14:00:00Z",
    "feedback": {
      "stillHappeningCount": 24,
      "clearedCount": 2,
      "flagCount": 0
    }
  }
}
```

#### POST `/alerts`
Create a new alert (requires authentication).

**Request Body:**
```json
{
  "category": "TRAFFIC",
  "title": "Traffic alert title",
  "summary": "Alert summary",
  "landmark": "Location landmark",
  "zone": "Ikeja",
  "latitude": 6.5965,
  "longitude": 3.3421,
  "sourceUrl": "https://example.com",
  "sourceName": "User Report"
}
```

**Response:**
```json
{
  "data": {
    "id": "new-alert-id",
    "category": "TRAFFIC",
    "title": "Traffic alert title",
    ...
  }
}
```

#### POST `/alerts/:id/vote`
Vote on an alert (requires authentication).

**Request Body:**
```json
{
  "type": "still"
}
// OR
{
  "type": "cleared"
}
// OR
{
  "type": "flag"
}
```

**Response:**
```json
{
  "data": {
    "id": "rad-001",
    "feedback": {
      "stillHappeningCount": 25,
      "clearedCount": 2,
      "flagCount": 0
    }
  }
}
```

### Zones

#### GET `/zones`
Get list of available service zones.

**Response:**
```json
{
  "data": [
    "Ikeja",
    "Lekki Phase 1",
    "Yaba",
    "Victoria Island",
    "Surulere",
    "Maryland",
    "Ajah",
    "Ibadan",
    "Ikorodu",
    "Oshodi",
    "Agege",
    "Festac"
  ]
}
```

### Notifications

#### GET `/notifications`
Get user notifications (requires authentication).

**Response:**
```json
{
  "data": [
    {
      "id": "notif-001",
      "alertId": "rad-001",
      "type": "priority",
      "read": false,
      "createdAt": "2025-01-15T10:00:00Z"
    }
  ]
}
```

#### POST `/notifications/:id/read`
Mark a notification as read (requires authentication).

**Response:**
```json
{
  "data": null
}
```

#### POST `/notifications/read-all`
Mark all notifications as read (requires authentication).

**Response:**
```json
{
  "data": null
}
```

## Authentication Flow

The frontend uses JWT tokens for authentication:

1. User logs in via `/auth/login`
2. Backend returns JWT token
3. Frontend stores token in localStorage (`alatz-auth-token`)
4. All subsequent requests include `Authorization: Bearer <token>` header
5. Token is automatically included by the API client

## Error Handling

The API client expects errors in the following format:

```json
{
  "data": null,
  "error": "Error message"
}
```

## Data Types

### AlertItem
```typescript
{
  id: string;
  tab: "RADAR" | "BOARD";
  category: "TRAFFIC" | "SECURITY" | "ACCIDENT" | "FIRE" | "JOB" | "NEWS" | "PROMO";
  title: string;
  summary: string;
  zone: string;
  landmark: string;
  coordinates: { lat: number; lng: number };
  sourceName: string;
  sourceUrl?: string;
  isVerified: boolean;
  isPinned: boolean;
  createdAt: string; // ISO 8601 timestamp
  expiresAt?: string; // ISO 8601 timestamp (for RADAR alerts only)
  feedback: {
    stillHappeningCount: number;
    clearedCount: number;
    flagCount: number;
  };
}
```

### User
```typescript
{
  id: string;
  name: string;
  email?: string;
  phone?: string;
  zone: string;
  radiusKm: number;
  pushRadarEnabled: boolean;
  pushBoardEnabled: boolean;
  trustScore: number;
  reportsCount: number;
  helpfulVotes: number;
  createdAt: string;
}
```

## Auto-Expiry Logic

The frontend automatically filters out expired RADAR alerts based on the `expiresAt` field. Backend should set expiry times as follows:

- TRAFFIC: 4 hours after creation
- SECURITY: 6 hours after creation
- ACCIDENT: 3 hours after creation
- FIRE: 3 hours after creation
- JOB: No expiry
- NEWS: No expiry
- PROMO: No expiry

## Push Notifications

The frontend includes push notification preferences in the user profile. Backend should:

1. Store user's push notification preferences
2. Send push notifications for RADAR alerts within user's radius when `pushRadarEnabled` is true
3. Send digest/badge notifications for BOARD items when `pushBoardEnabled` is true

## Testing

The frontend includes unit tests for core functionality. Run tests with:

```bash
pnpm test
```

## Deployment

1. Set environment variables for production:
   ```
   VITE_API_BASE_URL=https://your-production-api.com/v1
   ```

2. Build the application:
   ```bash
   pnpm build
   ```

3. Deploy the `dist` folder to your hosting provider.

## Support

For questions or issues with backend integration, refer to the API client implementation in `src/lib/api.ts` or the type definitions in `src/types/alert.ts`.
