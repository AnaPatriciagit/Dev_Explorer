import { rotas } from '@/lib/dados';
import { Lista } from './Lista';

export function ListaDeRotas() {
  return (
    <Lista
      itens={rotas.map((r) => ({
        titulo: r.nome,
        detalhe: `${r.etapas.length} etapas`,
        texto: r.texto,
        href: `/trilhas/${r.id}`,
        acao: 'Ver a rota',
      }))}
    />
  );
}
