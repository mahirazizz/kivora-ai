import { db } from "../config/database.js";
import { AppError } from "../middleware/error.middleware.js";
import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
} from "../types/auth.types.js";
import { generateToken } from "../utils/jwt.js";
import { comparePassword, hashPassword } from "../utils/password.js";

export async function registerUser(
  input: RegisterRequest
): Promise<AuthResponse> {
  const email = input.email.trim().toLowerCase();

  const existingUser = await db.user.findUnique({
    where: {
      email,
    },
  });

  if (existingUser) {
    throw new AppError(
      "Email already registered",
      "EMAIL_EXISTS",
      409
    );
  }

  const passwordHash = await hashPassword(input.password);

  const user = await db.user.create({
    data: {
      name: input.name.trim(),
      email,
      passwordHash,
    },
  });

  const token = generateToken(user.id);

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    token,
  };
}

export async function loginUser(
  input: LoginRequest
): Promise<AuthResponse> {
  const email = input.email.trim().toLowerCase();

  const user = await db.user.findUnique({
    where: {
      email,
    },
  });

  if (!user) {
    throw new AppError(
      "Invalid credentials",
      "INVALID_CREDENTIALS",
      401
    );
  }

  const isPasswordValid = await comparePassword(
    input.password,
    user.passwordHash
  );

  if (!isPasswordValid) {
    throw new AppError(
      "Invalid credentials",
      "INVALID_CREDENTIALS",
      401
    );
  }

  const token = generateToken(user.id);

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    token,
  };
}

export async function getCurrentUser(userId: string) {
  const user = await db.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!user) {
    throw new AppError(
      "User not found",
      "USER_NOT_FOUND",
      404
    );
  }

  return user;
}