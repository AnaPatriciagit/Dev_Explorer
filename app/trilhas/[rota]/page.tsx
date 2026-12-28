import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Etapas } from '@/componentes/Etapas';
import { rotas } from '@/lib/dados';

type Props = { params: Promise<{ rota: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => rotas.map((r) => ({ rota: r.id }));

const achar = async ({ params }: Props) => {
  const { rota } = await params;
  return rotas.find((r) => r.id === rota) ?? notFound();
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { nome, texto } = await achar(props);
  return { title: `Rota ${nome}`, description: texto };
}

export default async function PaginaDaRota(props: Props) {
  const rota = await achar(props);
  return <Etapas rota={rota} outras={rotas.filter((r) => r !== rota).map(({ id, nome }) => ({ id, nome }))} />;
}
