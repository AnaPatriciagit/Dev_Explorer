const L = 1440;
const A = 640;

const linhas = [[L * 0.82, A * 0.16, 1], [L * 0.3, A * 0.95, 4], [L * 1.02, A * 0.9, 2.4]]
  .flatMap(([cx, cy, s]) =>
    Array.from({ length: 10 }, (_, n) => {
      const r = 40 + n * 38;
      const pontos = Array.from({ length: 61 }, (_, k) => {
        const a = (k / 60) * 2 * Math.PI;
        const q = r * (1 + 0.13 * Math.sin(3 * a + s) + 0.07 * Math.sin(5 * a + s * 2 + r / 200));
        return `${(cx + q * 1.35 * Math.cos(a)).toFixed(1)} ${(cy + q * Math.sin(a)).toFixed(1)}`;
      });
      return `M${pontos.join('L')}Z`;
    }),
  )
  .join('');

export function Curvas() {
  return (
    <svg aria-hidden viewBox={`0 0 ${L} ${A}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
      <path d={linhas} fill="none" stroke="var(--color-curva)" strokeWidth={1.5} />
    </svg>
  );
}
