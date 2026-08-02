"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from "react";

export type CursorVariant = "default" | "hover" | "text" | "hidden";

type CursorState = {
  variant: CursorVariant;
  label: string;
  setCursor: (variant: CursorVariant, label?: string) => void;
  resetCursor: () => void;
};

const noop = () => {};

const CursorContext = createContext<CursorState>({
  variant: "default",
  label: "",
  setCursor: noop,
  resetCursor: noop,
});

export function CursorProvider({ children }: { children: ReactNode }) {
  const setCursor = useCallback((_v: CursorVariant, _l = "") => {}, []);
  const resetCursor = useCallback(() => {}, []);

  const value = useMemo(
    () => ({
      variant: "default" as const,
      label: "",
      setCursor,
      resetCursor,
    }),
    [setCursor, resetCursor]
  );

  return (
    <CursorContext.Provider value={value}>{children}</CursorContext.Provider>
  );
}

export function useCursor() {
  return useContext(CursorContext);
}
