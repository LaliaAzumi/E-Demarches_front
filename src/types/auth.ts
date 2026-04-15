export interface User {
  id: number;
  email: string;
  nom: string;
  prenom: string;
  nom_complet: string;
  telephone: string;
  role: string;
  role_display: string;
  is_active: boolean;
  created_at: string;
  avatar?: string;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password1: string;
  password2: string;
  nom: string;
  prenom: string;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  tokens?: AuthTokens;
  user?: User;
}
