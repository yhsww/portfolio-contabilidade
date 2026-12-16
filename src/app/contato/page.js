import { Phone, Mail, MapPin } from "lucide-react";
import FormularioContato from "../../components/FormularioContato";
import { site } from "../../config/site";

// SEO desta página: title vira "Contato | nome do site" e description é o resumo no Google
export const metadata = {
    title: "Contato",
    description: "Fale com a nossa equipe por telefone, e-mail ou WhatsApp e receba atendimento.",
};

// Rota "/contato". Só o formulário roda no navegador, o resto é feito no servidor.
export default function Contato() {
    const c = site.contato;
    const itens = [
        { icone: Phone, texto: c.telefone },
        { icone: Mail, texto: c.email },
        { icone: MapPin, texto: c.endereco },
    ];
    // link do WhatsApp já com uma mensagem pronta
    const whatsapp = `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(`Olá! Gostaria de saber mais sobre os serviços da ${site.nome}.`)}`;

    return (
        <section className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-14 md:flex-row md:gap-24 md:px-6 md:py-24">
            <div className="flex flex-1 flex-col items-start gap-8">
                <h1 className="text-3xl font-medium text-marca md:text-5xl">Contato</h1>
                <p className="text-texto/70">Fale com a nossa equipe e receba atendimento</p>
                <ul className="flex flex-col gap-5">
                    {itens.map(({ icone: Icone, texto }) => (
                        <li key={texto} className="flex items-center gap-4">
                            <Icone className="size-6 shrink-0 text-destaque" />
                            {texto}
                        </li>
                    ))}
                </ul>
                {/* abre em outra aba; o rel evita que a outra página controle esta */}
                <a href={whatsapp} target="_blank" rel="noopener noreferrer"
                   className="inline-flex h-11 items-center rounded-sm border border-marca/20 px-5 text-sm font-medium hover:bg-fundo-suave">
                    Falar no WhatsApp
                </a>
            </div>
            <FormularioContato />
        </section>
    );
}
