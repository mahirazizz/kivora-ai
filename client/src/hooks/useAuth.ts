import { useState } from "react";
import { getCurrentUser } from "../services/authService";
import type { User } from "../types/auth";

export function useAuth() {
  const [user, setUser] = useState<User | null>(() => getCurrentUser());
  const [isReady, setIsReady] = useState(true);

  return { user, setUser, isReady, setIsReady };
}
