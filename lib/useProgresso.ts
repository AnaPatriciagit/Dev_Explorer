'use client';

import { useMemo, useSyncExternalStore } from 'react';
import { lerFeito } from './progresso';

const CHAVE = 'dev-explorer-feito';
const ouvintes = new Set<() => void>();
let memoria = '{}';

function ler() {
  try {
    return localStorage.getItem(CHAVE) ?? memoria;
  } catch {
    return memoria;
  }
}

function assinar(avisar: () => void) {
  ouvintes.add(avisar);
  addEventListener('storage', avisar);
  return () => {
    ouvintes.delete(avisar);
    removeEventListener('storage', avisar);
  };
}

function marcar(chave: string, valor: boolean) {
  memoria = JSON.stringify({ ...lerFeito(ler()), [chave]: valor });
  try {
    localStorage.setItem(CHAVE, memoria);
  } catch {}
  ouvintes.forEach((avisar) => avisar());
}

export function useProgresso() {
  const bruto = useSyncExternalStore(assinar, ler, () => '{}');
  const feito = useMemo(() => lerFeito(bruto), [bruto]);
  return { feito, marcar };
}
