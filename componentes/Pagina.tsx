export function Pagina({ titulo, intro, children }: { titulo: string; intro: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="faixa py-[clamp(2.25rem,5vw,4.25rem)]">
      <h1>{titulo}</h1>
      <p className="mt-3.5">{intro}</p>
      {children}
    </div>
  );
}
