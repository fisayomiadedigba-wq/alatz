/**
 * API Client - Ready for Backend Integration
 * 
 * This file provides a structured API client that can easily switch between
 * mock data and real backend endpoints. Set USE_MOCK_DATA to false to connect
 * to your production backend.
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://api.alatz.app/v1";
const USE_MOCK_DATA = true; // Set to false when backend is ready

export interface ApiResponse<T> {
  data: T;
  error?: string;
  message?: string;
}

export interface LoginRequest {
  email?: string;
  phone?: string;
  password?: string;
  googleToken?: string;
}

export interface RegisterRequest {
  email?: string;
  phone?: string;
  password?: string;
  name: string;
  zone: string;
  radiusKm: number;
}

export interface User {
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

export interface AlertCreateRequest {
  category: "TRAFFIC" | "SECURITY" | "ACCIDENT" | "FIRE" | "JOB" | "NEWS" | "PROMO";
  title: string;
  summary: string;
  landmark: string;
  zone: string;
  latitude?: number;
  longitude?: number;
  sourceUrl?: string;
  sourceName?: string;
}

class ApiClient {
  private baseUrl: string;
  private token: string | null = null;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
    this.loadToken();
  }

  private loadToken() {
    this.token = localStorage.getItem("alatz-auth-token");
  }

  private setToken(token: string) {
    this.token = token;
    localStorage.setItem("alatz-auth-token", token);
  }

  private clearToken() {
    this.token = null;
    localStorage.removeItem("alatz-auth-token");
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    if (USE_MOCK_DATA) {
      return this.mockRequest<T>(endpoint, options);
    }

    const url = `${this.baseUrl}${endpoint}`;
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...options.headers,
    };

    if (this.token) {
      headers["Authorization"] = `Bearer ${this.token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        return { data: null as T, error: data.message || "Request failed" };
      }

      return { data };
    } catch (error) {
      return {
        data: null as T,
        error: error instanceof Error ? error.message : "Network error",
      };
    }
  }

  private async mockRequest<T>(endpoint: string, options: RequestInit): Promise<ApiResponse<T>> {
    // Mock implementation - will be replaced by real API calls
    // This is a placeholder that simulates API responses
    await new Promise((resolve) => setTimeout(resolve, 300));
    
    // Import mock data dynamically
    const { MOCK_ALERTS, SERVICE_ZONES } = await import("../data/mockAlerts");
    
    if (endpoint === "/alerts" && options.method === "GET") {
      return { data: MOCK_ALERTS as T };
    }
    
    if (endpoint.startsWith("/alerts/") && options.method === "GET") {
      const id = endpoint.split("/").pop();
      const alert = MOCK_ALERTS.find((a) => a.id === id);
      return { data: alert as T };
    }

    if (endpoint === "/auth/login" && options.method === "POST") {
      return {
        data: {
          user: {
            id: "mock-user-1",
            name: "Tobi Adebayo",
            email: "tobi@alatz.app",
            zone: "Ikeja",
            radiusKm: 5,
            pushRadarEnabled: true,
            pushBoardEnabled: false,
            trustScore: 4.8,
            reportsCount: 12,
            helpfulVotes: 86,
            createdAt: "2025-01-15T10:00:00Z",
          },
          token: "mock-jwt-token",
        } as T,
      };
    }

    if (endpoint === "/auth/register" && options.method === "POST") {
      return { data: { success: true } as T };
    }

    return { data: null as T, error: "Mock endpoint not implemented" };
  }

  // Auth endpoints
  async login(credentials: LoginRequest): Promise<ApiResponse<{ user: User; token: string }>> {
    const response = await this.request<{ user: User; token: string }>("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    });

    if (response.data && response.data.token) {
      this.setToken(response.data.token);
    }

    return response;
  }

  async register(data: RegisterRequest): Promise<ApiResponse<{ success: boolean }>> {
    return this.request<{ success: boolean }>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async logout(): Promise<void> {
    await this.request("/auth/logout", { method: "POST" });
    this.clearToken();
  }

  async getCurrentUser(): Promise<ApiResponse<User>> {
    return this.request<User>("/auth/me", { method: "GET" });
  }

  async updatePreferences(preferences: Partial<User>): Promise<ApiResponse<User>> {
    return this.request<User>("/user/preferences", {
      method: "PATCH",
      body: JSON.stringify(preferences),
    });
  }

  // Alert endpoints
  async getAlerts(params?: {
    zone?: string;
    category?: string;
    tab?: "RADAR" | "BOARD";
    limit?: number;
  }): Promise<ApiResponse<any[]>> {
    const queryString = new URLSearchParams(params as any).toString();
    return this.request<any[]>(`/alerts?${queryString}`, { method: "GET" });
  }

  async getAlertById(id: string): Promise<ApiResponse<any>> {
    return this.request<any>(`/alerts/${id}`, { method: "GET" });
  }

  async createAlert(data: AlertCreateRequest): Promise<ApiResponse<any>> {
    return this.request<any>("/alerts", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async voteOnAlert(
    id: string,
    type: "still" | "cleared" | "flag"
  ): Promise<ApiResponse<any>> {
    return this.request<any>(`/alerts/${id}/vote`, {
      method: "POST",
      body: JSON.stringify({ type }),
    });
  }

  // Zone endpoints
  async getZones(): Promise<ApiResponse<string[]>> {
    return this.request<string[]>("/zones", { method: "GET" });
  }

  // Notification endpoints
  async getNotifications(): Promise<ApiResponse<any[]>> {
    return this.request<any[]>("/notifications", { method: "GET" });
  }

  async markNotificationRead(id: string): Promise<ApiResponse<void>> {
    return this.request<void>(`/notifications/${id}/read`, {
      method: "POST",
    });
  }

  async markAllNotificationsRead(): Promise<ApiResponse<void>> {
    return this.request<void>("/notifications/read-all", {
      method: "POST",
    });
  }
}

export const api = new ApiClient();
