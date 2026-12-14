import { useEffect, useState } from "react";
import { api } from "../api/client";
import type { GlossaryDetail } from "../types";

export default function GuidedSteps({ slug, showIntro = true }: { slug: string; showIntro?: boolean }) {
  const [term, setTerm] = useState<GlossaryDetail | null>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    api.term(slug).then(setTerm).catch(() => setTerm(null));
  }, [slug]);

  if (!term) return null;
  const steps = term.steps;
  if (steps.length === 0) return showIntro ? <p>{term.text_aprendiz}</p> : null;

  return (
    <div className="steps">
      {showIntro && <p>{term.text_aprendiz}</p>}
      <ol>
        {steps.slice(0, current + 1).map((s) => (
          <li key={s.order}>{s.content}</li>
        ))}
      </ol>
      {current < steps.length - 1 && <button onClick={() => setCurrent(current + 1)}>Próximo passo</button>}
    </div>
  );
}
