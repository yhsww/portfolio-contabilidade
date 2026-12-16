import Image from "next/image";
import { ShieldCheck, Eye, Handshake } from "lucide-react";
import Cartao from "../../components/Cartao";
import Secao from "../../components/Secao";

// SEO desta página: title vira "Sobre nós | nome do site" e description é o resumo no Google
export const metadata = {
    title: "Sobre nós",
    description: "Conheça o escritório: atendimento próximo, ética, clareza e responsabilidade nas decisões do seu negócio.",
};

// deixo os textos aqui em cima para ficar fácil de editar; o "icone" guarda o ícone em si
const valores = [
    { icone: ShieldCheck, titulo: "Confiança", texto: "Sigilo e responsabilidade com as informações do seu negócio." },
    { icone: Eye, titulo: "Transparência", texto: "Números e prazos explicados de forma clara, sem letras miúdas." },
    { icone: Handshake, titulo: "Compromisso", texto: "Acompanhamento próximo e entrega no prazo, sempre." },
];

// Rota "/sobre"
export default function Sobre() {
    return (
        <>
            {/* texto e foto: lado a lado no desktop, um embaixo do outro no celular */}
            <section className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-14 md:flex-row md:items-center md:gap-24 md:px-6 md:py-24">
                <div className="flex flex-1 flex-col items-start gap-6">
                    <h1 className="text-3xl font-medium text-marca md:text-5xl">Sobre nós</h1>
                    <p className="text-texto/70">
                        Nascemos para tornar a contabilidade simples e próxima de quem
                        empreende. Atuamos com ética, clareza e responsabilidade, para que você tenha
                        segurança nas decisões do seu negócio.
                    </p>
                    <p className="text-texto/70">
                        Acompanhamos cada cliente de perto, com atendimento direto e relatórios fáceis de entender.
                    </p>
                </div>
                <div className="flex-1">
                    <Image
                        src="/img/escritorio.jpg"
                        alt="Sala de reuniões do escritório"
                        width={1200}
                        height={900}
                        className="h-64 w-full rounded-sm object-cover md:h-96"
                    />
                </div>
            </section>
            <Secao suave>
                <h2 className="text-2xl font-medium text-marca md:text-3xl">Nossos valores</h2>
                <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-3">
                    {valores.map((v) => (
                        <Cartao key={v.titulo} icone={v.icone} titulo={v.titulo}>{v.texto}</Cartao>
                    ))}
                </div>
            </Secao>
        </>
    );
}
