import { icons } from 'lucide-react';
import type { Metadata } from 'next';
import { Lista } from '@/componentes/Lista';
import { Pagina } from '@/componentes/Pagina';
import { comunidades } from '@/lib/dados';

export const metadata: Metadata = { title: 'Comunidades' };

export default function Comunidades() {
  return (
    <Pagina titulo="Comunidades" intro="Onde o aprendizado acontece em conjunto. Conecte-se, tire dúvidas e evolua.">
      <Lista itens={comunidades.map((c) => ({ titulo: c.nome, detalhe: c.plataforma, texto: c.descricao, href: c.link, icone: icons[c.icone as keyof typeof icons], acao: 'Entrar' }))} />
    </Pagina>
  );
}
