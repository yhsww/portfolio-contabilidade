import "./global.css";
import Cabecalho from "../components/Cabecalho";
import { Montserrat } from "next/font/google";
import { site } from "../config/site";
import Rodape from "../components/Rodape";

// Roda antes da página aparecer: aplica o tema salvo (ou o do aparelho) e evita o "piscar" de claro para escuro
const scriptTema = `try{var t=localStorage.getItem("tema");if(t==="escuro"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

const montserrat = Montserrat({subsets:["latin"], variable:"--fonte-marca"});

// SEO = ajudar o Google (e as prévias de link) a entender o site.
// O que fica aqui vale para TODAS as páginas, a menos que a página mude.
export const metadata = {
    metadataBase: new URL(site.url), // endereço do site; o Next usa para montar links completos (a imagem da prévia, por exemplo)
    // title é o texto azul que aparece no Google e na aba do navegador.
    // default: título da página inicial. template: nas outras, o %s vira o título da página
    title: { default: site.nome, template: `%s | ${site.nome}` },
    description: site.descricao, // o resumo que aparece embaixo do título no Google
    // canonical: diz ao Google qual é a URL "oficial" de cada página (evita contar a mesma página duas vezes)
    alternates: { canonical: "./" },
    // Open Graph: controla a prévia (imagem, título, texto) quando alguém cola o link no WhatsApp, LinkedIn etc.
    // A imagem vem sozinha do arquivo opengraph-image.png, que está na pasta app
    openGraph: {
        siteName: site.nome,
        title: site.nome,
        description: site.descricao,
        type: "website",
        locale: "pt_BR",
    },
};

// Dados estruturados (JSON-LD): um "cartão de visita" em formato que o Google lê direto.
// Com ele o Google sabe que isto é um escritório de contabilidade, com este telefone e endereço.
// Os valores vêm do site.js, então mudar lá já atualiza aqui.
const dadosEstruturados = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    name: site.nome,
    description: site.descricao,
    url: site.url,
    telephone: site.contato.telefone,
    email: site.contato.email,
    address: { "@type": "PostalAddress", streetAddress: site.contato.endereco, addressCountry: "BR" },
};

export default function RootLayout({children}) { //define a base do site, onde o conteúdo é exibido
    return( //componente q o react redesenha; formatação padrão em português para os textos; o body é o conteúdo que será exibido dentro da página
        <html lang="pt-BR" className={montserrat.variable} suppressHydrationWarning> {/* suppressHydrationWarning: o script acima muda a classe antes do React carregar */}
        <body>
            <script dangerouslySetInnerHTML={{ __html: scriptTema }} />
            {/* o replace evita que um "<" dentro dos dados feche a tag por engano */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados).replace(/</g, "\\u003c") }}
            />
            {/* link para quem navega pelo teclado pular o menu; só aparece quando recebe o foco (Tab) */}
            <a
                href="#conteudo"
                className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-marca focus:px-4 focus:py-2 focus:text-fundo"
            >
                Pular para o conteúdo
            </a>
            <Cabecalho/> 
            {/* main marca a área principal da página para leitores de tela; o id é o destino do link acima */}
            <main id="conteudo">{children}</main>
            <Rodape/>
        </body> 
        </html>
    );
}

//layout.js -> moldura que serve de base para todas as demais páginas