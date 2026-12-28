export type Feito = Record<string, boolean>;
type Etapa = { id: string; pronto: string[] };

export const chave = (etapa: string, i: number) => `${etapa}-${i}`;

export const concluida = (e: Etapa, feito: Feito) => e.pronto.every((_, i) => feito[chave(e.id, i)] === true);

export function lerFeito(bruto: string): Feito {
  try {
    const v: unknown = JSON.parse(bruto);
    return v && typeof v === 'object' ? (v as Feito) : {};
  } catch {
    return {};
  }
}
