// API configuration and client for LoveSync backend
const API_BASE_URL = "http://localhost:3000"; // Change this to your backend URL

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  user: {
    id: string;
    username: string;
    email: string;
  };
}

export interface ApiError {
  message: string;
  statusCode: number;
}

class ApiClient {
  private baseURL: string;
  private token: string | null = null;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  setToken(token: string) {
    this.token = token;
  }

  clearToken() {
    this.token = null;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;

    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...options.headers,
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      if (!response.ok) {
        const errorData: ApiError = await response.json();
        throw new Error(errorData.message || "An error occurred");
      }

      return await response.json();
    } catch (error) {
      console.error("API request failed:", error);
      throw error;
    }
  }

  // Auth endpoints
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    return this.request<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    });
  }

  async register(userData: RegisterRequest): Promise<AuthResponse> {
    return this.request<AuthResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify(userData),
    });
  }

  async verifyEmail(token: string): Promise<{ message: string }> {
    return this.request<{ message: string }>(`/auth/verify-email/${token}`, {
      method: "GET",
    });
  }

  // User endpoints
  async getProfile(): Promise<any> {
    return this.request<any>("/users/profile");
  }

  async updateProfile(data: any): Promise<any> {
    return this.request<any>("/users/profile", {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  // Discovery endpoints
  async getDiscoveryUsers(filters?: any): Promise<any[]> {
    const queryParams = filters
      ? `?${new URLSearchParams(filters).toString()}`
      : "";
    return this.request<any[]>(`/users/discovery${queryParams}`);
  }

  // Swipe endpoints
  async swipeUser(userId: string, action: "like" | "pass"): Promise<any> {
    return this.request<any>("/swipes", {
      method: "POST",
      body: JSON.stringify({ targetUserId: userId, action }),
    });
  }

  // Messages endpoints
  async getConversations(): Promise<any[]> {
    return this.request<any[]>("/messages/conversations");
  }

  async getMessages(conversationId: string): Promise<any[]> {
    return this.request<any[]>(`/messages/${conversationId}`);
  }

  async sendMessage(conversationId: string, content: string): Promise<any> {
    return this.request<any>("/messages", {
      method: "POST",
      body: JSON.stringify({ conversationId, content }),
    });
  }
}

// Create and export the API client instance
export const apiClient = new ApiClient(API_BASE_URL);

// Auth service functions
export const authService = {
  async login(email: string, password: string) {
    try {
      const response = await apiClient.login({ email, password });
      apiClient.setToken(response.access_token);
      return response;
    } catch (error) {
      throw error;
    }
  },

  async register(username: string, email: string, password: string) {
    try {
      const response = await apiClient.register({ username, email, password });
      apiClient.setToken(response.access_token);
      return response;
    } catch (error) {
      throw error;
    }
  },

  logout() {
    apiClient.clearToken();
  },

  isAuthenticated() {
    return !!apiClient.token;
  },
};



