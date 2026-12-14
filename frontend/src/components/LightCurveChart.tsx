import type { Data } from "plotly.js";
import Plotly from "plotly.js-basic-dist-min";
import createPlotlyComponent from "react-plotly.js/factory";

const Plot = createPlotlyComponent(Plotly);

interface Props {
  x: (number | null)[];
  y: (number | null)[];
  xTitle: string;
  yTitle: string;
  overlayX?: (number | null)[];
  overlayY?: (number | null)[];
}

export default function LightCurveChart({ x, y, xTitle, yTitle, overlayX, overlayY }: Props) {
  const data: Data[] = [
    { x, y, type: "scattergl", mode: "markers", marker: { size: 3, color: "#6FC3C0" }, name: "Medidas" },
  ];
  if (overlayX && overlayY) {
    data.push({ x: overlayX, y: overlayY, type: "scatter", mode: "lines", line: { color: "#F0B35B", width: 3 }, name: "Mediana" });
  }
  return (
    <Plot
      data={data}
      layout={{
        autosize: true,
        height: 380,
        margin: { l: 60, r: 20, t: 10, b: 50 },
        paper_bgcolor: "rgba(0,0,0,0)",
        plot_bgcolor: "rgba(0,0,0,0)",
        font: { color: "#E9E4F2", family: "Public Sans, sans-serif" },
        xaxis: { title: { text: xTitle }, gridcolor: "#2A3058" },
        yaxis: { title: { text: yTitle }, gridcolor: "#2A3058" },
        legend: { orientation: "h" },
      }}
      config={{ responsive: true, displaylogo: false }}
      style={{ width: "100%" }}
      useResizeHandler
    />
  );
}
