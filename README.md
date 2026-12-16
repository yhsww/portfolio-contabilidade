# Site para escritório de contabilidade

Site institucional de exemplo para um escritório de contabilidade: apresenta o escritório, os serviços e as formas de contato.
É um projeto de **portfólio**. Nome, contato, endereço e marca são **fictícios**.

## O que o site tem

| Página | Rota | Conteúdo |
|---|---|---|
| Início | `/` | Apresentação, resumo dos serviços, diferenciais e chamada para contato |
| Serviços | `/servicos` | Os 6 serviços oferecidos |
| Sobre | `/sobre` | Quem somos e os valores do escritório |
| Contato | `/contato` | Telefone, e-mail, endereço e formulário que abre o WhatsApp |
| Privacidade | `/privacidade` | Política de privacidade (LGPD) |

## Telas

### Início
![Página Início](docs/screenshots/inicio.jpg)

### Serviços
![Página Serviços](docs/screenshots/servicos.jpg)

### Sobre
![Página Sobre](docs/screenshots/sobre.jpg)

### Contato
![Página Contato](docs/screenshots/contato.jpg)

### Versão para celular
<img src="docs/screenshots/inicio-mobile.jpg" alt="Página Início no celular" width="320">

## Stack

| Tecnologia | Versão | Para que serve |
|---|---|---|
| [Next.js](https://nextjs.org) (App Router) | 16 | Framework: rotas, renderização e otimização de imagens e fontes |
| [React](https://react.dev) | 19 | Interface em componentes |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Estilo por classes utilitárias, com tema próprio |
| [lucide-react](https://lucide.dev) | 1 | Ícones |
| Montserrat (`next/font`) | - | Fonte da marca, carregada pelo Next.js |
| Node.js | 22 | Ambiente de execução |

## Arquitetura

O projeto usa o **App Router** do Next.js: cada pasta dentro de `src/app` com um `page.js` vira uma rota.
Todas as páginas são **estáticas**, geradas no build, e só o formulário de contato roda no navegador.

```
src/
├── app/                      rotas (cada pasta com page.js vira uma URL)
│   ├── layout.js             moldura de todas as páginas: fonte, cabeçalho e rodapé
│   ├── global.css            Tailwind e tema (cores e fonte)
│   ├── icon.svg              favicon
│   ├── page.js               Início
│   ├── servicos/page.js
│   ├── sobre/page.js
│   ├── contato/page.js
│   └── privacidade/page.js
├── components/               peças reutilizáveis
│   ├── Cabecalho.js          logo e menu (marca a página atual)
│   ├── Rodape.js
│   ├── Botao.js              botão primário e secundário
│   ├── Cartao.js             cartão de serviço ou valor
│   ├── Secao.js              faixa de largura total com conteúdo centralizado
│   └── FormularioContato.js  formulário (único componente de navegador)
└── config/
    └── site.js               dados do escritório e lista de serviços
public/
├── logo-*.svg                logos em SVG (monograma, vertical e horizontal, claras e escuras)
└── img/                      fotos das seções
```

### Decisões de projeto

- **Dados em um só lugar.** Nome, contato, menu e serviços ficam em `src/config/site.js`. Para usar o site com outro escritório, é só editar esse arquivo e trocar logos e fotos. Nenhuma página precisa mudar.
- **Tema com tokens.** As cores ficam no `@theme` do `global.css` (`marca`, `destaque`, `texto`...). Cada token vira classes como `bg-marca` e `text-destaque`, então trocar uma cor muda o site inteiro.
- **Componentes pequenos e reaproveitados.** O mesmo `Cartao` aparece em Início, Serviços e Sobre, e a lista de serviços é percorrida com `.map`.
- **Mobile primeiro.** As classes sem prefixo valem para o celular e o prefixo `md:` acrescenta o layout de desktop (a partir de 768 px).
- **Servidor por padrão.** Só os componentes que precisam de navegador usam `"use client"`: o cabeçalho (para marcar a página ativa) e o formulário.
- **Formulário sem backend.** Ao enviar, o formulário monta a mensagem e abre o WhatsApp do escritório. Não guarda dados em servidor.
- **Logos em SVG.** Ficam nítidas em qualquer tamanho e têm versão clara e escura.

## Como rodar

Requer Node.js 20 ou mais recente.

```bash
npm install
npm run dev      # desenvolvimento em http://localhost:3000
npm run build    # build de produção
npm start        # serve o build
```

## Personalização

1. Dados e serviços: `src/config/site.js`
2. Cores e fonte: `src/app/global.css`
3. Logos: `public/logo-*.svg`
4. Fotos: `public/img/`

## Próximos passos

- Menu para celular (botão hambúrguer).
- Modo escuro.
- Envio do formulário por e-mail, com backend.
