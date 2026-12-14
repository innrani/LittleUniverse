import { useMode } from "../hooks/ModeContext";

export default function ModeToggle() {
  const { mode, setMode } = useMode();
  return (
    <div className="mode-toggle" role="radiogroup" aria-label="Modo de explicação">
      <button role="radio" aria-checked={mode === "bebe"} onClick={() => setMode("bebe")}>
        Bebê
      </button>
      <button role="radio" aria-checked={mode === "aprendiz"} onClick={() => setMode("aprendiz")}>
        Aprendiz
      </button>
    </div>
  );
}
