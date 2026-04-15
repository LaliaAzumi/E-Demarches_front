import { apiFetch } from './api';
import type { LoginCredentials, RegisterData, AuthResponse, User } from '../types/auth';

const AUTH_ENDPOINTS = {
  login: '/api/auth/login',
  register: '/api/auth/register',
  logout: '/api/auth/logout',
  me: '/api/auth/me',
  google: '/api/auth/google',
  refresh: '/api/auth/refresh',
};

export const AuthService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await apiFetch(AUTH_ENDPOINTS.login, {
      method: 'POST',
      requiresAuth: false,
      body: JSON.stringify(credentials),
    });

    const data = await response.json();
    
    if (data.success && data.tokens) {
      localStorage.setItem('accessToken', data.tokens.access);
      localStorage.setItem('refreshToken', data.tokens.refresh);
    }

    return data;
  },

  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await apiFetch(AUTH_ENDPOINTS.register, {
      method: 'POST',
      requiresAuth: false,
      body: JSON.stringify(data),
    });

    return response.json();
  },

  async logout(): Promise<void> {
    try {
      await apiFetch(AUTH_ENDPOINTS.logout, {
        method: 'POST',
      });
    } finally {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
    }
  },

  async getCurrentUser(): Promise<User | null> {
    const token = localStorage.getItem('accessToken');
    if (!token) return null;

    try {
      const response = await apiFetch(AUTH_ENDPOINTS.me);
      const data = await response.json();
      return data.success ? data.user : null;
    } catch {
      return null;
    }
  },

  async googleLogin(accessToken: string): Promise<AuthResponse> {
    const response = await apiFetch(AUTH_ENDPOINTS.google, {
      method: 'POST',
      requiresAuth: false,
      body: JSON.stringify({ access_token: accessToken }),
    });

    const data = await response.json();
    
    if (data.success && data.tokens) {
      localStorage.setItem('accessToken', data.tokens.access);
      localStorage.setItem('refreshToken', data.tokens.refresh);
    }

    return data;
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem('accessToken');
  },
};
