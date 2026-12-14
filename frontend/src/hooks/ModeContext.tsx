import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Mode } from "../types";

const ModeContext = createContext<{ mode: Mode; setMode: (m: Mode) => void }>({ mode: "bebe", setMode: () => {} });

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>(() => (localStorage.getItem("lu-mode") as Mode) || "bebe");
  useEffect(() => localStorage.setItem("lu-mode", mode), [mode]);
  return <ModeContext.Provider value={{ mode, setMode }}>{children}</ModeContext.Provider>;
}

export const useMode = () => useContext(ModeContext);
