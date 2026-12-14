export type Mode = "bebe" | "aprendiz";

export interface Planet {
  id: number;
  name: string;
  period_days: number | null;
  epoch_btjd: number | null;
  depth_percent: number | null;
  radius_earth: number | null;
  status: string;
}

export interface StarSummary {
  tic_id: number;
  name: string;
  magnitude: number | null;
  planets: Planet[];
}

export interface StarDetail extends StarSummary {
  ra: number | null;
  dec: number | null;
  teff: number | null;
  radius_sun: number | null;
  observations: { sector: number; exptime_s: number | null }[];
}

export interface NasaImage {
  nasa_id: string;
  title: string;
  description: string;
  image_url: string;
  details_url: string;
  credit: string | null;
  is_illustration: boolean;
}

export interface GlossaryTerm {
  slug: string;
  term: string;
  text_bebe: string;
  text_aprendiz: string;
}

export interface GlossaryDetail extends GlossaryTerm {
  steps: { order: number; content: string }[];
}

export interface LightCurve {
  time_btjd: (number | null)[];
  flux: (number | null)[];
}

export interface Folded {
  period_days: number;
  phase: (number | null)[];
  flux: (number | null)[];
  binned_phase: (number | null)[];
  binned_flux: (number | null)[];
}

export interface Periodogram {
  period_days: (number | null)[];
  power: (number | null)[];
}
