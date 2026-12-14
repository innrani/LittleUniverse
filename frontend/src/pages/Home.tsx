import { Link } from "react-router-dom";

/** Trânsito sintético desenhado em SVG: a primeira coisa que a pessoa vê é o fenômeno. */
function TransitSketch() {
  const w = 720;
  const h = 160;
  const pts: string[] = [];
  for (let i = 0; i <= w; i += 4) {
    const t = i / w;
    const inTransit = t > 0.38 && t < 0.62;
    const edge = Math.min(t - 0.38, 0.62 - t);
    const dip = inTransit ? Math.min(1, edge / 0.03) * 38 : 0;
    const noise = Math.sin(i * 1.7) * 1.2 + Math.cos(i * 0.6) * 0.8;
    pts.push(`${i},${40 + dip + noise}`);
  }
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Queda de brilho de uma estrela durante o trânsito de um planeta" className="sketch">
      <polyline points={pts.join(" ")} fill="none" stroke="#6FC3C0" strokeWidth="2.5" />
      <text x={w * 0.5} y={128} textAnchor="middle" fill="#8C90B3" fontSize="14">
        o planeta passa na frente da estrela e o brilho cai
      </text>
    </svg>
  );
}

export default function Home() {
  return (
    <section className="home">
      <h1>Dados reais de telescópio, explicados no seu ritmo.</h1>
      <TransitSketch />
      <p className="lead">
        O Little Universe reúne curvas de luz da missão TESS, da NASA, e ajuda você a entender o que está vendo. Escolha o modo Bebê para ler tudo traduzido, ou o modo Aprendiz para aprender a ler
        os dados passo a passo.
      </p>
      <Link className="button" to="/objetos">
        Ver estrelas e planetas
      </Link>
    </section>
  );
}
