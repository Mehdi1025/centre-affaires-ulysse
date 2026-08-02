"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import CustomCursor from "@/components/ui/CustomCursor";

/**
 * Variants possibles du curseur.
 *  - default : petit point + anneau qui suit
 *  - hover   : anneau agrandi (survol d'un lien / bouton)
 *  - text    : affiche un label (ex. "Voir", "Play") au centre
 *  - hidden  : masqué (ex. sur une vidéo plein écran)
 */
export type CursorVariant = "default" | "hover" | "text" | "hidden";

type CursorState = {
  variant: CursorVariant;
  label: string;
  setCursor: (variant: CursorVariant, label?: string) => void;
  resetCursor: () => void;
};

const CursorContext = createContext<CursorState | null>(null);

export function CursorProvider({ children }: { children: ReactNode }) {
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [label, setLabel] = useState("");

  const setCursor = useCallback((v: CursorVariant, l = "") => {
    setVariant(v);
    setLabel(l);
  }, []);

  const resetCursor = useCallback(() => {
    setVariant("default");
    setLabel("");
  }, []);

  const value = useMemo(
    () => ({ variant, label, setCursor, resetCursor }),
    [variant, label, setCursor, resetCursor]
  );

  return (
    <CursorContext.Provider value={value}>
      {/* Le curseur vit au-dessus de tout le contenu */}
      <CustomCursor />
      {children}
    </CursorContext.Provider>
  );
}

/** Hook consommé par les composants interactifs (boutons, liens, cartes...). */
export function useCursor() {
  const ctx = useContext(CursorContext);
  if (!ctx) {
    throw new Error("useCursor doit être utilisé dans <CursorProvider />");
  }
  return ctx;
}
