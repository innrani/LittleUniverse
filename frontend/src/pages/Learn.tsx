import { useState } from "react";
import GuidedSteps from "../components/GuidedSteps";
import { useGlossary } from "../hooks/useGlossary";
import { useMode } from "../hooks/ModeContext";

export default function Learn() {
  const terms = useGlossary();
  const { mode } = useMode();
  const [expandedTerm, setExpandedTerm] = useState<string | null>(null);

  return (
    <section>
      <h1>Aprender</h1>
      <dl className="glossary">
        {terms.map((t) => (
          <div key={t.slug}>
            <dt>{t.term}</dt>
            <dd>
              <p>{mode === "bebe" ? t.text_bebe : t.text_aprendiz}</p>
              {mode === "aprendiz" && (
                <>
                  <button
                    className="link learn-more"
                    aria-expanded={expandedTerm === t.slug}
                    aria-controls={`learn-more-${t.slug}`}
                    onClick={() => setExpandedTerm(expandedTerm === t.slug ? null : t.slug)}
                  >
                    {expandedTerm === t.slug ? "Fechar explicação" : "Vamos ler?"}
                  </button>
                  {expandedTerm === t.slug && (
                    <div id={`learn-more-${t.slug}`}>
                      <GuidedSteps slug={t.slug} showIntro={false} />
                    </div>
                  )}
                </>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
