import { useContext } from "react";
import { ToastContext } from "../context/toastContext";

// Custom hook to consume ToastContext with defensive assertion
export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}

export default useToast;
