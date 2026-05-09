import { createContext, useContext, useEffect, useState } from 'react';
import useAuthStore from '../store/authStore';
import { getMe } from '../services/authService';
const AuthContext = createContext(null);
export const AuthProvider = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const { user, token, setAuth, logout } = useAuthStore();
  useEffect(() => {
    const verify = async () => {
      if (token) {
        try {
          const res = await getMe();
          setAuth(res.data.data, token);
        } catch { logout(); }
      }
      setLoading(false);
    };
    verify();
  }, []);
  return <AuthContext.Provider value={{ user, token, loading, setAuth, logout }}>{children}</AuthContext.Provider>;
};
export const useAuth = () => useContext(AuthContext);
