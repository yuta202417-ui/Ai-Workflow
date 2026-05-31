import { useEffect, useState } from "react";
import { getProfile } from "../services/authService";
import { useAuthStore } from "../store/authStore";

export function useAuth() {
  const { token, user, setUser, logout } = useAuthStore();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!token) {
      setReady(true);
      return;
    }
    getProfile()
      .then(setUser)
      .catch(logout)
      .finally(() => setReady(true));
  }, [token, setUser, logout]);

  return { token, user, ready, logout };
}
