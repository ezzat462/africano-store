import { Link } from "react-router-dom";
import { createContext, useCallback, useContext, useRef, useState } from "react";

const ToastContext = createContext(() => {});

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const timer = useRef(null);

  // show(message) or show(message, { label, to }): a small toast that stays
  // out of the way — it never opens a panel, it just confirms and offers
  // one small action (e.g. "روح للسلة").
  const show = useCallback((msg, action) => {
    setToast({ message: msg, action: action ?? null });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 4000);
  }, []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div
        className={`toast${toast ? " is-on" : ""}`}
        role="status"
        aria-live="polite"
      >
        <span>{toast?.message ?? ""}</span>
        {toast?.action && (
          <Link
            className="toast-action"
            to={toast.action.to}
            onClick={() => setToast(null)}
          >
            {toast.action.label}
          </Link>
        )}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
