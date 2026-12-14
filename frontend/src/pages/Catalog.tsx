import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client";
import type { StarSummary } from "../types";

export default function Catalog() {
  const [q, setQ] = useState("");
  const [items, setItems] = useState<StarSummary[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const id = setTimeout(() => {
      api.searchObjects(q).then(setItems).catch((e) => setError(e.message));
    }, 250);
    return () => clearTimeout(id);
  }, [q]);

  return (
    <section>
      <h1>Estrelas e planetas</h1>
      <label className="search">
        Buscar por nome ou TIC ID
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ex.: TOI-700 ou 150428135" />
      </label>
      {error && <p role="alert">Não foi possível carregar o catálogo: {error}</p>}
      {!error && items.length === 0 && <p>Nenhum objeto encontrado. Se o catálogo está vazio, rode a ingestão descrita no README.</p>}
      <ul className="rows">
        {items.map((s) => (
          <li key={s.tic_id}>
            <Link to={`/objetos/${s.tic_id}`}>
              <strong>{s.name}</strong>
              <span>TIC {s.tic_id}</span>
              <span>{s.planets.map((p) => p.name).join(", ")}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
