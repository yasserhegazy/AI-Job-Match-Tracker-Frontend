export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  fullName: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  uid: string;
  token: string;
  password: string;
}

export interface AuthResponse {
  user: UserResponse;
  access: string;
  refresh: string;
}

export interface UserResponse {
  id: string;
  email: string;
  fullName: string;
  isEmailVerified: boolean;
  createdAt: string;
}

export interface TokenRefreshResponse {
  access: string;
  refresh: string;
}

export interface MessageResponse {
  message: string;
}
