# Site para escritório de contabilidade

Site institucional de exemplo, feito para portfólio. Nome, contato, endereço e marca são **fictícios**.

**Ver ao vivo:** https://portfolio-contabilidade.vercel.app

![Página Início](docs/screenshots/inicio.jpg)

## Páginas

| Página | Rota |
|---|---|
| Início | `/` |
| Serviços | `/servicos` |
| Sobre | `/sobre` |
| Contato (formulário envia por e-mail) | `/contato` |
| Privacidade (LGPD) | `/privacidade` |

<details>
<summary>Ver todas as telas</summary>

![Serviços](docs/screenshots/servicos.jpg)
![Sobre](docs/screenshots/sobre.jpg)
![Contato](docs/screenshots/contato.jpg)

**Modo escuro** (botão no cabeçalho):

![Início no modo escuro](docs/screenshots/inicio-escuro.jpg)

<img src="docs/screenshots/inicio-mobile.jpg" alt="Início no celular" width="320">

</details>

## Stack

- **Next.js 16** (App Router) e **React 19**
- **Tailwind CSS 4**, com tema próprio e modo escuro (botão de tema, lembra a escolha)
- **lucide-react** (ícones) e **Montserrat** via `next/font`
- **Zod** (validação) e **MailerSend** (e-mail)
- Node.js 20+

## Arquitetura

Cada pasta de `src/app` com um `page.js` vira uma rota. As páginas são estáticas; só o cabeçalho (menu) e o formulário rodam no navegador.

```
src/
├── app/           rotas, layout.js e global.css (tema)
├── components/    Cabecalho, Rodape, Botao, Cartao, Secao, FormularioContato
└── config/
    └── site.js    dados do escritório e lista de serviços
public/            logos em SVG e fotos
```

- **Dados em um só lugar:** trocar o escritório é editar `site.js`, as logos e as fotos.
- **Cores em tokens:** `@theme` em `global.css` gera classes como `bg-marca` e `text-destaque`.
- **Modo escuro:** começa pelo tema do aparelho e tem botão para alternar (a escolha fica salva no navegador); as cores são variáveis em `global.css` e as logos têm versão clara e branca.
- **Acessibilidade:** link "pular para o conteúdo", `<main>`, contorno de foco nos campos, contraste conferido (WCAG AA) nos dois temas e `alt` nas imagens.
- **Mobile primeiro:** classes sem prefixo valem no celular; `md:` acrescenta o desktop.
- **SEO:** título e descrição por página, Open Graph, `sitemap.xml`, `robots.txt` e dados estruturados (`AccountingService`). No deploy, defina `NEXT_PUBLIC_SITE_URL` com o endereço do site.
- **Formulário com backend:** `POST /api/contato` valida com Zod, barra spam (honeypot e limite por IP) e envia por e-mail com MailerSend. Se o envio falhar, oferece o WhatsApp.

## Como rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

Para o envio de e-mail, copie `.env.example` para `.env.local` e preencha `MAILERSEND_API_KEY`, `CONTATO_REMETENTE` e `CONTATO_DESTINO`. Sem isso, o formulário avisa que o envio não está configurado.

