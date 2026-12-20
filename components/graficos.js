import { brl } from "../data/produtos";

export function Linha({ dados }) {
  const w = 120, h = 36;
  const min = Math.min(...dados), r = Math.max(...dados) - min || 1;
  const pts = dados.map((v, i) => `${(i / (dados.length - 1)) * w},${h - 3 - ((v - min) / r) * (h - 6)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h} preserveAspectRatio="none" aria-hidden="true">
      <polyline points={pts} className="mini" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Historico({ p }) {
  const w = 560, h = 230, pad = 28, d = p.historico;
  const min = Math.min(...d) * 0.97, r = Math.max(...d) * 1.03 - min;
  const x = (i) => pad + (i / (d.length - 1)) * (w - 2 * pad);
  const y = (v) => h - pad - ((v - min) / r) * (h - 2 * pad);
  const pts = d.map((v, i) => `${x(i)},${y(v)}`).join(" ");
  const u = d.length - 1;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" role="img" aria-label={`Histórico de preço de ${p.nome} nos últimos 12 meses`}>
      <line x1={pad} x2={w - pad} y1={y(p.media)} y2={y(p.media)} className="ref" />
      <text x={pad} y={y(p.media) - 8} className="refTxt">preço médio {brl(p.media)}</text>
      <polyline points={pts} className="trilha" />
      <circle cx={x(u)} cy={y(d[u])} r="7" className="ponto" />
    </svg>
  );
}
