import { httpClient } from "@/core/api/http-client";
import type {
  LoginRequest,
  RegisterRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  AuthResponse,
  MessageResponse,
  UserResponse,
} from "./auth.dto";

export const authService = {
  register(data: RegisterRequest) {
    return httpClient<AuthResponse>("/auth/register", {
      method: "POST",
      body: data,
      auth: false,
    });
  },

  login(data: LoginRequest) {
    return httpClient<AuthResponse>("/auth/login", {
      method: "POST",
      body: data,
      auth: false,
    });
  },

  logout(refreshToken: string) {
    return httpClient<void>("/auth/logout", {
      method: "POST",
      body: { refresh: refreshToken },
    });
  },

  forgotPassword(data: ForgotPasswordRequest) {
    return httpClient<MessageResponse>("/auth/forgot-password", {
      method: "POST",
      body: data,
      auth: false,
    });
  },

  resetPassword(data: ResetPasswordRequest) {
    return httpClient<MessageResponse>("/auth/reset-password", {
      method: "POST",
      body: data,
      auth: false,
    });
  },

  getMe() {
    return httpClient<UserResponse>("/me");
  },
};
