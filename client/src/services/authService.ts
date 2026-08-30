import type { LoginFormData, RegisterFormData, User } from "../types/auth";
import { mockUser } from "../utils/mockData";

const AUTH_KEY = "kivora-auth-user";

export const login = async (payload: LoginFormData): Promise<User> => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  if (!payload.email || !payload.password) {
    throw new Error("Email and password are required.");
  }

  const user = { ...mockUser, email: payload.email };
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  return user;
};

export const register = async (payload: RegisterFormData): Promise<User> => {
  await new Promise((resolve) => setTimeout(resolve, 700));

  if (!payload.fullName || !payload.email || !payload.password) {
    throw new Error("Please complete all fields.");
  }

  if (payload.password !== payload.confirmPassword) {
    throw new Error("Passwords do not match.");
  }

  if (!payload.agreeToTerms) {
    throw new Error("Please accept the terms to continue.");
  }

  const user = { ...mockUser, name: payload.fullName, email: payload.email };
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  return user;
};

export const logout = async (): Promise<void> => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  localStorage.removeItem(AUTH_KEY);
};

export const getCurrentUser = (): User | null => {
  const storedUser = localStorage.getItem(AUTH_KEY);
  return storedUser ? (JSON.parse(storedUser) as User) : null;
};
