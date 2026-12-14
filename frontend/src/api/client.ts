import type { Folded, GlossaryDetail, GlossaryTerm, LightCurve, NasaImage, Periodogram, StarDetail, StarSummary } from "../types";

const configuredApiBase = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");
const API_BASE_URL = configuredApiBase || "/api";

async function get<T>(path: string): Promise<T> {
  if (import.meta.env.BASE_URL !== "/" && !configuredApiBase) {
    throw new Error("URL da API não configurada. Defina VITE_API_URL nas variáveis do GitHub Actions.");
  }

  const res = await fetch(`${API_BASE_URL}${path}`);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json() as Promise<T>;
}

const sectorQs = (sector?: number) => (sector ? `?sector=${sector}` : "");

export const api = {
  searchObjects: (q: string) => get<StarSummary[]>(`/objects?q=${encodeURIComponent(q)}`),
  object: (tic: number) => get<StarDetail>(`/objects/${tic}`),
  images: (tic: number) => get<NasaImage[]>(`/objects/${tic}/images`),
  lightcurve: (tic: number, sector?: number) => get<LightCurve>(`/objects/${tic}/lightcurve${sectorQs(sector)}`),
  folded: (tic: number, sector?: number) => get<Folded>(`/objects/${tic}/folded${sectorQs(sector)}`),
  periodogram: (tic: number, sector?: number) => get<Periodogram>(`/objects/${tic}/periodogram${sectorQs(sector)}`),
  glossary: () => get<GlossaryTerm[]>("/glossary"),
  term: (slug: string) => get<GlossaryDetail>(`/glossary/${slug}`),
};
