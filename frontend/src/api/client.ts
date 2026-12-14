import type { Folded, GlossaryDetail, GlossaryTerm, LightCurve, NasaImage, Periodogram, StarDetail, StarSummary } from "../types";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "/api").replace(/\/+$/, "");

async function get<T>(path: string): Promise<T> {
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
