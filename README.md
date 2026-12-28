# Dev_Explorer
> Status do Projeto: 🚀 Desenvolvido

## 👤 Autores

- [@Ana Patricia](https://github.com/AnaPatriciagit)

## 🛠 Tecnologias utilizadas 

 - Next.js e React
 - TypeScript
 - Tailwind CSS
 - Motion (animações)
 - Lucide (ícones)
 - Zod (validação dos dados)

## 📌 Funcionalidades
- [x] Auxiliar novos desenvolvedores e centralizar conteúdos, insights e dicas práticas para facilitar o dia a dia dev.


O Dev.Explorer nasceu para dar aquele empurrãozinho em quem está começando na tecnologia. O objetivo é simplificar o seu caminho reunindo trilhas de estudos gratuitas, comunidades ativas, eventos e as melhores fontes de vagas em um só lugar.

E o mais legal: o projeto é 100% open source! Qualquer pessoa pode ajudar a construir a plataforma. Se você quiser indicar um curso maneiro ou uma vaga aberta, não precisa mexer em códigos complicados: basta adicionar as informações direto nos nossos arquivos JSON no GITHUB.

## 💻 Como rodar

Precisa do Node 22.18 ou mais novo.

```
npm install
npm run dev
```

Abra http://localhost:3000. Antes de enviar uma mudança, rode `npm test` e `npm run build`.

## ✍️ Onde fica o conteúdo

| Arquivo | O que tem |
|---|---|
| `dados/rotas.json` | Rotas de estudo e suas etapas. O vídeo (`assista`) é opcional: abra a primeira aula pela playlist, no YouTube, e copie o endereço inteiro para o `link` |
| `dados/trilhas.json` | Cursos e livros gratuitos |
| `dados/engenharia.json` | Materiais de engenharia de software |
| `dados/comunidades.json` | Comunidades. O campo `icone` é o nome de um ícone de [lucide.dev/icons](https://lucide.dev/icons), como `Rocket` |
| `dados/vagas.json` | Onde encontrar vagas |
| `dados/consultorias.json` | Consultorias e seus programas de entrada |
| `dados/eventos.json` | Eventos |
| `dados/projetos.json` | Projetos do mural |

Se faltar um campo ou o link não começar com `https://`, o `npm test` mostra a posição do item (contando do zero) e o campo para corrigir.
