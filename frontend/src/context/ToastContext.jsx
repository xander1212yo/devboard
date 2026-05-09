import { createContext, useContext } from 'react';
import toast from 'react-hot-toast';
const ToastContext = createContext(null);
export const ToastProvider = ({ children }) => {
  const success = (msg) => toast.success(msg);
  const error = (msg) => toast.error(msg);
  const info = (msg) => toast(msg);
  return <ToastContext.Provider value={{ success, error, info }}>{children}</ToastContext.Provider>;
};
export const useToast = () => useContext(ToastContext);
