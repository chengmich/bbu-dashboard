import {
  createContext,
  useState,
  useEffect,
} from "react";

import authService from "../services/auth.service";

export const AuthContext = createContext(null);

const getActiveCampuses = (user) =>
  (user?.campuses ?? []).filter(
    (campus) =>
      campus.active &&
      Boolean(campus.pivot?.active)
  );

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [campus, setCampus] = useState(null);

  const clearAuth = () => {
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("campus_id");

    setUser(null);
    setCampus(null);
  };

  const initializeCampus = (currentUser) => {
    const campuses = getActiveCampuses(currentUser);

    const savedId = sessionStorage.getItem("campus_id");

    const selected =
      campuses.find(
        (item) => String(item.id) === savedId
      ) ?? campuses[0] ?? null;

    setCampus(selected);

    if (selected) {
      sessionStorage.setItem(
        "campus_id",
        String(selected.id)
      );
    } else {
      sessionStorage.removeItem("campus_id");
    }
  };

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const token =
          sessionStorage.getItem("access_token");

        if (!token) return;

        const currentUser =
          await authService.getUser();

        if (!currentUser.active) {
          clearAuth();
          return;
        }

        setUser(currentUser);
        initializeCampus(currentUser);
      } catch {
        clearAuth();
      } finally {
        setLoading(false);
      }
    };

    window.addEventListener(
      "auth:unauthorized",
      clearAuth
    );

    initializeAuth();

    return () => {
      window.removeEventListener(
        "auth:unauthorized",
        clearAuth
      );
    };
  }, []);

  const login = async (email, password) => {
    const data = await authService.login(
      email,
      password
    );

    if (!data.user.active) {
      throw new Error("Your account is inactive.");
    }

    sessionStorage.setItem(
      "access_token",
      data.token
    );

    setUser(data.user);
    initializeCampus(data.user);

    return data;
  };

  const logout = async () => {
    try {
      await authService.logout();
    } finally {
      clearAuth();
    }
  };

  const switchCampus = (campusId) => {
    const selected = getActiveCampuses(user).find(
      (item) =>
        String(item.id) === String(campusId)
    );

    if (!selected) {
      throw new Error("Campus access denied.");
    }

    sessionStorage.setItem(
      "campus_id",
      String(selected.id)
    );

    setCampus(selected);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        campus,
        campuses: getActiveCampuses(user),
        loading,
        login,
        logout,
        switchCampus,
        isAuthenticated: Boolean(user?.active),
        isPlatformAdmin:
          user?.platform_admin === true,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}