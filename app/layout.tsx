import type { Metadata } from 'next';
import { Overpass } from 'next/font/google';
import { MotionConfig } from 'motion/react';
import { Topo } from '@/componentes/Topo';
import { REPO } from '@/lib/dados';
import './globals.css';

const overpass = Overpass({ subsets: ['latin'], variable: '--font-overpass' });

export const metadata: Metadata = {
  title: { default: 'Dev.Explorer, o guia de quem está começando em tecnologia', template: '%s | Dev.Explorer' },
  description: 'Rotas de estudo gratuitas, comunidades, vagas e eventos para quem está começando em tecnologia.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={overpass.variable}>
      <body className="flex min-h-dvh flex-col bg-fundo text-[17px] leading-normal text-tinta">
        <MotionConfig reducedMotion="user">
          <Topo />
          <main className="grow">{children}</main>
          <footer className="bg-campo text-white">
            <div className="faixa flex flex-wrap justify-between gap-x-8 gap-y-2 py-7">
              <span>Criado por Patricia, 2026</span>
              <a className="underline" href={REPO}>Código no GitHub</a>
            </div>
          </footer>
        </MotionConfig>
      </body>
    </html>
  );
}
