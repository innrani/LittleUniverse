import { useEffect, useState } from "react";
import { api } from "../api/client";
import type { GlossaryTerm } from "../types";

let cache: Promise<GlossaryTerm[]> | null = null;

export function useGlossary() {
  const [terms, setTerms] = useState<GlossaryTerm[]>([]);
  useEffect(() => {
    cache ??= api.glossary();
    cache.then(setTerms).catch(() => {
      cache = null;
    });
  }, []);
  return terms;
}
