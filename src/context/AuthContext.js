import AsyncStorage from "@react-native-async-storage/async-storage";
import { Alert } from "react-native";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { login as loginRequest } from "../services/authService";
import {
  setForbiddenHandler,
  setUnauthorizedHandler,
} from "../services/apiClient";
import { USER_ROLES } from "../utils/constants";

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
    setToken(null);
    setRole(null);
    await AsyncStorage.multiRemove([TOKEN_KEY, ROLE_KEY]);
  }, []);

  const showForbiddenAlert = useCallback((message) => {
    Alert.alert("Acceso restringido", message);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(logout);
    setForbiddenHandler(showForbiddenAlert);
    return () => {
      setUnauthorizedHandler(null);
      setForbiddenHandler(null);
    };
  }, [logout, showForbiddenAlert]);

  const login = useCallback(async (credentials) => {
    const session = await loginRequest(credentials);
    const role = session.user?.rol ?? session.user?.role ?? session.role;
    if (!session.token || !USER_ROLES.includes(role)) {
      throw new Error("La respuesta de autenticación no contiene token y rol.");
    }
    await AsyncStorage.multiSet([
      [TOKEN_KEY, session.token],
      [ROLE_KEY, role],
    ]);
    setToken(session.token);
    setRole(role);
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
