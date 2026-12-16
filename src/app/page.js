import Image from "next/image";
import { Check } from "lucide-react";
import Botao from "../components/Botao";
import Cartao from "../components/Cartao";
import Secao from "../components/Secao";
import { site } from "../config/site";

// cada page.js dentro de src/app vira uma página. Este aqui é a "/"
export default function Inicio() {
    return (
        <>
            {/* Hero: texto em cima e logo embaixo no celular; lado a lado no desktop */}
            <section className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-14 md:flex-row md:items-center md:gap-24 md:px-6 md:py-24">
                <div className="flex flex-1 flex-col items-start gap-8">
                    <h1 className="text-3xl font-medium text-marca md:text-5xl">
                        Contabilidade e confiança em um só lugar
                    </h1>
                    <p className="text-texto/70">{site.descricao}</p>
                    <div className="flex w-full flex-col gap-4 md:w-auto md:flex-row">
                        <Botao href="/contato">Fale conosco</Botao>
                        <Botao href="/servicos" variante="secundario">Conheça os serviços</Botao>
                    </div>
                </div>
                <div className="flex flex-1 justify-center">
                    {/* logo clara e logo branca: o dark: escolhe qual aparece */}
                    <Image
                        src="/logo-vertical-uniforme.svg"
                        alt={site.nome}
                        width={360}
                        height={243}
                        priority
                        className="h-auto w-full max-w-70 md:max-w-105 dark:hidden"
                    />
                    <Image
                        src="/logo-vertical-uniforme-escuro.svg"
                        alt={site.nome}
                        width={360}
                        height={243}
                        priority
                        className="hidden h-auto w-full max-w-70 md:max-w-105 dark:block"
                    />
                </div>
            </section>

            {/* Serviços: mostro só os 3 primeiros da lista que está no site.js */}
            <Secao suave>
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium text-marca md:text-3xl">Nossos serviços</h2>
                    <p className="text-texto/70">O que fazemos pela contabilidade do seu negócio.</p>
                </div>
                {/* uma coluna no celular, três no desktop */}
                <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-3">
                    {site.servicos.slice(0, 3).map((s) => (
                        <Cartao key={s.titulo} icone={s.icone} titulo={s.titulo}>{s.texto}</Cartao>
                    ))}
                </div>
                <Botao href="/servicos" variante="secundario">Ver todos os serviços</Botao>
            </Secao>

            {/* Atendimento: o object-cover faz a foto preencher o espaço sem ficar esticada */}
            <section className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-14 md:flex-row md:items-center md:gap-24 md:px-6 md:py-24">
                <div className="flex-1">
                    <Image
                        src="/img/atendimento.jpg"
                        alt="Documentos e calculadora sobre a mesa"
                        width={1200}
                        height={900}
                        className="h-64 w-full rounded-sm object-cover md:h-96"
                    />
                </div>
                <div className="flex flex-1 flex-col items-start gap-8">
                    <h2 className="text-2xl font-medium text-marca md:text-3xl">
                        Atendimento especializado, do jeito que o seu negócio precisa
                    </h2>
                    <p className="text-texto/70">
                        Você fala direto com quem cuida da sua contabilidade, sem robô e sem fila.
                    </p>
                    <ul className="flex flex-col gap-4">
                        {[
                            "Atendimento pelo WhatsApp, com resposta rápida",
                            "Prazos acompanhados e avisados com antecedência",
                            "Relatórios claros, concisos e de fácil compreensão",
                        ].map((item) => (
                            <li key={item} className="flex items-center gap-3">
                                <Check className="size-5 shrink-0 text-destaque" />
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Chamada final para contato */}
            <section className="border-t border-marca/15 bg-fundo-suave">
                <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-4 py-14 md:flex-row md:items-center md:justify-between md:px-6 md:py-16">
                    <div className="flex flex-col gap-4">
                        <h2 className="text-2xl font-medium text-marca md:text-3xl">Vamos conversar sobre o seu negócio?</h2>
                        <p className="text-texto/70">Fale com a gente pelo WhatsApp ou envie uma mensagem.</p>
                    </div>
                    <Botao href="/contato">Fale conosco</Botao>
                </div>
            </section>
        </>
    );
}
