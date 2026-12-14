import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../api/client";
import ExplainedValue from "../components/ExplainedValue";
import type { NasaImage, StarDetail } from "../types";

const fmt = (v: number | null | undefined, digits = 2, unit = "") => (v == null ? "sem dado" : `${v.toFixed(digits)}${unit}`);

export default function ObjectDetail() {
  const { tic } = useParams();
  const [star, setStar] = useState<StarDetail | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [images, setImages] = useState<NasaImage[]>([]);
  const [imagesError, setImagesError] = useState<string | null>(null);
  const [imagesLoading, setImagesLoading] = useState(true);

  useEffect(() => {
    api.object(Number(tic)).then(setStar).catch((e) => setError(e.message));
  }, [tic]);

  useEffect(() => {
    let active = true;
    setImagesLoading(true);
    setImagesError(null);
    api.images(Number(tic))
      .then((result) => {
        if (active) setImages(result);
      })
      .catch((e) => {
        if (active) setImagesError(e.message);
      })
      .finally(() => {
        if (active) setImagesLoading(false);
      });

    return () => {
      active = false;
    };
  }, [tic]);

  if (error) return <p role="alert">Não foi possível carregar este objeto: {error}</p>;
  if (!star) return <p>Carregando...</p>;

  return (
    <section>
      <h1>{star.name}</h1>
      <p>TIC {star.tic_id}</p>

      <h2>Estrela</h2>
      <dl>
        <ExplainedValue slug="temperatura" label="Temperatura">{fmt(star.teff, 0, " K")}</ExplainedValue>
      </dl>

      {star.planets.map((p) => (
        <div key={p.id}>
          <h2>{p.name}</h2>
          <dl>
            <ExplainedValue slug="periodo" label="Período orbital">{fmt(p.period_days, 3, " dias")}</ExplainedValue>
            <ExplainedValue slug="profundidade" label="Profundidade do trânsito">{fmt(p.depth_percent, 3, "%")}</ExplainedValue>
            <ExplainedValue slug="raio" label="Raio">{fmt(p.radius_earth, 2, " raios da Terra")}</ExplainedValue>
          </dl>
        </div>
      ))}

      <h2>Imagens da NASA</h2>
      {imagesLoading && <p>Procurando imagens no acervo da NASA...</p>}
      {imagesError && <p role="alert">Não foi possível carregar imagens da NASA: {imagesError}</p>}
      {!imagesLoading && !imagesError && images.length === 0 && (
        <p>Nenhuma imagem relacionada encontrada no acervo da NASA.</p>
      )}
      {images.length > 0 && (
        <div className="nasa-images">
          {images.map((image) => (
            <figure key={image.nasa_id}>
              <img src={image.image_url} alt={image.title} loading="lazy" />
              <figcaption>
                <strong>{image.title}</strong>
                <p>{image.is_illustration ? "Ilustração/visualização artística" : "Imagem do acervo NASA"}</p>
                {image.description && <p>{image.description}</p>}
                <p>Crédito: {image.credit ?? "NASA"}</p>
                <a href={image.details_url} target="_blank" rel="noreferrer">
                  Ver fonte na NASA
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      <h2>Observações da TESS</h2>
      <p>Setores com curva de luz: {star.observations.map((o) => o.sector).join(", ") || "nenhum"}</p>
      <Link className="button" to={`/objetos/${star.tic_id}/curva`}>
        Abrir curva de luz
      </Link>
    </section>
  );
}
