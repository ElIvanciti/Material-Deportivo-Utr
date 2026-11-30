import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { login as loginRequest } from "../services/authService";
import { setUnauthorizedHandler } from "../services/apiClient";

const TOKEN_KEY = "auth_token";
const ROLE_KEY = "auth_role";
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function restoreSession() {
      try {
        const [savedToken, savedRole] = await Promise.all([
          AsyncStorage.getItem(TOKEN_KEY),
          AsyncStorage.getItem(ROLE_KEY),
        ]);
        if (savedToken && savedRole) {
          setToken(savedToken);
          setRole(savedRole);
        }
      } catch (error) {
        console.error("No se pudo restaurar la sesión.", error);
      } finally {
        setLoading(false);
      }
    }

    restoreSession();
  }, []);

  const logout = useCallback(async () => {
    await AsyncStorage.multiRemove([TOKEN_KEY, ROLE_KEY]);
    setToken(null);
    setRole(null);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(logout);
    return () => setUnauthorizedHandler(null);
  }, [logout]);

  const login = useCallback(async (credentials) => {
    const session = await loginRequest(credentials);
    if (!session.token || !session.role) {
      throw new Error("La respuesta de autenticación no contiene token y rol.");
    }
    await AsyncStorage.multiSet([
      [TOKEN_KEY, session.token],
      [ROLE_KEY, session.role],
    ]);
    setToken(session.token);
    setRole(session.role);
  }, []);

  const value = useMemo(
    () => ({ token, role, loading, login, logout }),
    [token, role, loading, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider.");
  }
  return context;
}
