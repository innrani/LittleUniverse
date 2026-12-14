import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api/client";
import GuidedSteps from "../components/GuidedSteps";
import LightCurveChart from "../components/LightCurveChart";
import { useMode } from "../hooks/ModeContext";
import { useGlossary } from "../hooks/useGlossary";
import type { Folded, LightCurve, Periodogram, StarDetail } from "../types";

type View = "curva" | "dobrada" | "periodograma";

export default function LightCurveExplorer() {
  const { tic } = useParams();
  const ticId = Number(tic);
  const { mode } = useMode();
  const glossary = useGlossary();
  const [star, setStar] = useState<StarDetail | null>(null);
  const [sector, setSector] = useState<number | undefined>();
  const [view, setView] = useState<View>("curva");
  const [lc, setLc] = useState<LightCurve | null>(null);
  const [folded, setFolded] = useState<Folded | null>(null);
  const [pg, setPg] = useState<Periodogram | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.object(ticId).then((s) => {
      setStar(s);
      setSector(s.observations[0]?.sector);
    }).catch((e) => setError(e.message));
  }, [ticId]);

  useEffect(() => {
    setError(null);
    if (view === "curva") api.lightcurve(ticId, sector).then(setLc).catch((e) => setError(e.message));
    if (view === "dobrada") api.folded(ticId, sector).then(setFolded).catch((e) => setError(e.message));
    if (view === "periodograma") api.periodogram(ticId, sector).then(setPg).catch((e) => setError(e.message));
  }, [ticId, sector, view]);

  const termSlug = view === "curva" ? "curva-de-luz" : view === "dobrada" ? "transito" : "periodo";
  const bebeText = glossary.find((t) => t.slug === termSlug)?.text_bebe;

  return (
    <section>
      <h1>Curva de luz {star ? `de ${star.name}` : ""}</h1>

      <div className="controls">
        <label>
          Setor
          <select value={sector ?? ""} onChange={(e) => setSector(Number(e.target.value) || undefined)}>
            {star?.observations.map((o) => (
              <option key={o.sector} value={o.sector}>
                {o.sector}
              </option>
            ))}
          </select>
        </label>
        <div role="tablist">
          <button role="tab" aria-selected={view === "curva"} onClick={() => setView("curva")}>Curva</button>
          <button role="tab" aria-selected={view === "dobrada"} onClick={() => setView("dobrada")}>Dobrada pelo período</button>
          <button role="tab" aria-selected={view === "periodograma"} onClick={() => setView("periodograma")}>Periodograma</button>
        </div>
      </div>

      {error && <p role="alert">{error}</p>}
      {view === "curva" && lc && <LightCurveChart x={lc.time_btjd} y={lc.flux} xTitle="Tempo (BTJD)" yTitle="Fluxo normalizado" />}
      {view === "dobrada" && folded && (
        <LightCurveChart x={folded.phase} y={folded.flux} xTitle="Fase orbital" yTitle="Fluxo normalizado" overlayX={folded.binned_phase} overlayY={folded.binned_flux} />
      )}
      {view === "periodograma" && pg && <LightCurveChart x={pg.period_days} y={pg.power} xTitle="Período (dias)" yTitle="Potência" />}

      {mode === "bebe" && bebeText && <p className="hint">{bebeText}</p>}
      {mode === "aprendiz" && <GuidedSteps slug={termSlug} />}
    </section>
  );
}
