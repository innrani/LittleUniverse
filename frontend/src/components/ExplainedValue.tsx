import { useState, type ReactNode } from "react";
import { useMode } from "../hooks/ModeContext";
import { useGlossary } from "../hooks/useGlossary";
import GuidedSteps from "./GuidedSteps";

interface Props {
  slug: string;
  label: string;
  children: ReactNode;
}

/** Mostra um valor científico com a explicação do modo atual. */
export default function ExplainedValue({ slug, label, children }: Props) {
  const { mode } = useMode();
  const glossary = useGlossary();
  const [open, setOpen] = useState(false);
  const term = glossary.find((t) => t.slug === slug);

  return (
    <div className="explained">
      <dt>{label}</dt>
      <dd>
        <span className="value">{children}</span>
        {mode === "bebe" && term && <p className="hint">{term.text_bebe}</p>}
        {mode === "aprendiz" && term && (
          <>
            <button className="link" aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? "Fechar explicação" : "Aprender a ler este valor"}
            </button>
            {open && <GuidedSteps slug={slug} />}
          </>
        )}
      </dd>
    </div>
  );
}
