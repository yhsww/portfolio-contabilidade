import "./global.css";
import Cabecalho from "../components/Cabecalho";
import { Montserrat } from "next/font/google";
import { site } from "../config/site";
import Rodape from "../components/Rodape";

const montserrat = Montserrat({subsets:["latin"], variable:"--fonte-marca"});

export const metadata = { //define o cabeçalho do site
    title: site.nome,
    description: site.descricao,
};

export default function RootLayout({children}) { //define a base do site, onde o conteúdo é exibido
    return( //componente q o react redesenha; formatação padrão em português para os textos; o body é o conteúdo que será exibido dentro da página
        <html lang="pt-BR" className={montserrat.variable}> 
        <body>
            <Cabecalho/> 
                {children}
            <Rodape/>
        </body> 
        </html>
    );
}

//layout.js -> moldura que serve de base para todas as demais páginas