import { REPO, rotas } from '@/lib/dados';
import { Lista } from './Lista';

export function ListaDeRotas() {
  return (
    <Lista
      itens={rotas.map((r) => ({
        titulo: r.nome,
        detalhe: r.etapas.length ? `${r.etapas.length} etapas` : 'Em aberto',
        texto: r.texto,
        href: r.etapas.length ? `/trilhas/${r.id}` : `${REPO}/issues`,
        acao: r.etapas.length ? 'Ver a rota' : 'Quero escrever',
      }))}
    />
  );
}
