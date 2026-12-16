import { site } from "../../config/site";

// SEO desta página: title vira "Política de Privacidade | nome do site" e description é o resumo no Google
export const metadata = {
    title: "Política de Privacidade",
    description: "Como coletamos, usamos e protegemos os seus dados, conforme a LGPD.",
};

// para mudar o texto da política, é só editar aqui
const blocos = [
    { titulo: "Dados que coletamos", texto: "Coletamos apenas as informações que você nos envia pelo formulário de contato, como nome, e-mail, telefone e mensagem." },
    { titulo: "Como usamos os dados", texto: "Usamos os dados para responder ao seu contato e prestar os serviços solicitados. Não vendemos nem compartilhamos suas informações com terceiros para fins de marketing." },
    { titulo: "Seus direitos (LGPD)", texto: "Você pode solicitar acesso, correção ou exclusão dos seus dados a qualquer momento, conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018)." },
    { titulo: "Contato sobre privacidade", texto: `Para exercer seus direitos ou tirar dúvidas, escreva para ${site.contato.email}.` },
];

// Rota "/privacidade"
export default function Privacidade() {
    return (
        <section className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-14 md:px-6 md:py-24">
            <h1 className="text-3xl font-medium text-marca md:text-5xl">Política de Privacidade</h1>
            {/* max-w-3xl deixa o texto numa largura boa de ler */}
            <div className="flex max-w-3xl flex-col gap-10">
                {blocos.map((b) => (
                    <div key={b.titulo} className="flex flex-col gap-3">
                        <h2 className="text-xl font-medium text-marca">{b.titulo}</h2>
                        <p className="text-texto/70">{b.texto}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
