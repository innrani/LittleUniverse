import { Link } from "react-router-dom";
import { useMode } from "../hooks/ModeContext";

function TransitSketch() {
  const w = 760;
  const h = 210;
  const pts = [
    [0, 86], [8, 83], [18, 86], [28, 81], [38, 84], [48, 80], [58, 82], [68, 76],
    [78, 84], [88, 79], [98, 81], [108, 78], [118, 82], [128, 80], [138, 76],
    [148, 79], [158, 77], [168, 80], [178, 74], [188, 79], [198, 77], [208, 80],
    [218, 76], [228, 78], [238, 75], [248, 79], [258, 74], [268, 77], [278, 78],
    [288, 73], [298, 76], [308, 74], [318, 77], [328, 79], [338, 75], [348, 78],
    [358, 76], [368, 79], [378, 77], [388, 78], [398, 77], [408, 72], [418, 69],
    [428, 82], [438, 104], [448, 122], [458, 139], [468, 150], [478, 153],
    [488, 151], [498, 145], [508, 132], [518, 112], [528, 90], [538, 76],
    [548, 71], [558, 74], [568, 70], [578, 73], [588, 69], [598, 72], [608, 68],
    [618, 70], [628, 67], [638, 71], [648, 68], [658, 72], [668, 69], [678, 71],
    [688, 67], [698, 70], [708, 72], [718, 68], [728, 71], [738, 69], [748, 72],
  ].map(([x, y]) => `${x},${y}`).join(" ");

  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Queda de brilho de uma estrela durante o trânsito de um planeta" className="sketch">
      {[58, 96, 134, 172].map((y) => (
        <line key={y} x1="48" y1={y} x2="748" y2={y} stroke="#d7dcff" strokeOpacity="0.16" strokeWidth="1" />
      ))}
      {[48, 188, 328, 468, 608, 748].map((x) => (
        <line key={x} x1={x} y1="58" x2={x} y2="172" stroke="#d7dcff" strokeOpacity="0.12" strokeWidth="1" />
      ))}
      <line x1="48" y1="58" x2="48" y2="172" stroke="#edf0ff" strokeWidth="2" />
      <line x1="48" y1="172" x2="748" y2="172" stroke="#edf0ff" strokeWidth="2" />
      <polyline points={pts} fill="none" stroke="#9ec2d8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {[
        [0,86],[18,83],[38,84],[58,82],[78,84],[108,81],[138,76],[168,80],[198,77],[228,78],
        [258,74],[288,73],[318,77],[348,78],[378,77],[408,72],[438,104],[458,139],[478,153],
        [498,145],[528,112],[558,74],[588,69],[618,70],[648,71],[678,71],[708,72],[738,69],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" fill="#f49fce" />
      ))}
      {[
        ["1.02",58], ["1.00",96], ["0.98",134], ["0.96",172],
      ].map(([text, y]) => (
        <text key={text} x="38" y={Number(y) + 5} textAnchor="end" fill="#cfd5ec" fontSize="18">{text}</text>
      ))}
      {[0,5,10,15,20,25,30].map((day, i) => (
        <text key={day} x={48 + i * 700 / 6} y="194" textAnchor="middle" fill="#cfd5ec" fontSize="18">{day}</text>
      ))}
      <text x="398" y="208" textAnchor="middle" fill="#cfd5ec" fontSize="18">Tempo (dias)</text>
      <text transform="translate(13 115) rotate(-90)" textAnchor="middle" fill="#cfd5ec" fontSize="18">Brilho relativo</text>
    </svg>
  );
}

export default function Home() {
  const { setMode } = useMode();

  return (
    <section className="home">
      <TransitSketch />
      <h1>Aprenda conceitos astronômicos explorando dados reais da missão TESS</h1>
      <p className="lead">Entenda como funcionam curvas de luz, trânsitos planetários e outros conceitos de Astronomia de forma guiada, no seu ritmo e no seu nível de conhecimento.</p>
      <div className="mode-cards">
        <Link className="mode-card bebe-card" to="/objetos" onClick={() => setMode("bebe")}>
          <span className="mode-icon" aria-hidden="true">☺</span>
          <span className="mode-copy"><strong>Bebê</strong><small>Tudo explicado de zero, com linguagem simples e direta</small></span>
        </Link>
        <Link className="mode-card aprendiz-card" to="/objetos" onClick={() => setMode("aprendiz")}>
          <span className="mode-icon planet-icon" aria-hidden="true">◉</span>
          <span className="mode-copy"><strong>Aprendiz</strong><small>Os dados são apresentados aos poucos, com explicações graduais para você aprender e interpretar as informações</small></span>
        </Link>
      </div>
    </section>
  );
}
