"use client"; // usa estado e o evento de envio, que só existem no navegador
import { useState } from "react";
import Link from "next/link";
import { site } from "../config/site";

// as classes dos campos são iguais, então guardo numa variável
const campo = "h-11 w-full rounded-sm border border-marca/20 bg-fundo px-3 focus:border-marca focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marca disabled:opacity-60"; // o contorno no foco ajuda quem usa o teclado

export default function FormularioContato() {
    // em que ponto o formulário está: "parado", "enviando", "ok" ou "erro"
    const [estado, setEstado] = useState("parado");
    const [mensagemErro, setMensagemErro] = useState("");

    async function enviar(e) {
        e.preventDefault(); // impede a página de recarregar
        const formulario = e.currentTarget;
        const d = new FormData(formulario); // pega o valor de cada campo pelo name dele
        setEstado("enviando");

        try {
            const resposta = await fetch("/api/contato", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    nome: d.get("nome"),
                    email: d.get("email"),
                    telefone: d.get("telefone"),
                    mensagem: d.get("mensagem"),
                    consentimento: d.get("consentimento") === "on",
                    website: d.get("website"), // honeypot: tem que chegar vazio
                }),
            });
            const resultado = await resposta.json();

            if (!resposta.ok) throw new Error(resultado.erro);
            formulario.reset();
            setEstado("ok");
        } catch (erro) {
            // erro.message vem do servidor; se a rede caiu, usamos um texto padrão
            setMensagemErro(erro.message || "Não foi possível enviar agora.");
            setEstado("erro");
        }
    }

    // atalho: se o envio falhar, a pessoa ainda consegue falar pelo WhatsApp
    const whatsapp = `https://wa.me/${site.contato.whatsapp}?text=${encodeURIComponent("Olá! Tentei falar pelo site e não consegui. Gostaria de saber mais sobre os serviços.")}`;
    const enviando = estado === "enviando";

    return (
        <form onSubmit={enviar} className="flex flex-1 flex-col gap-6 rounded-sm border border-marca/15 bg-cartao p-6 md:p-10">
            <h2 className="text-xl font-medium text-marca">Envie uma mensagem</h2>

            {/* o label envolve o campo, então clicar no texto já foca nele; o required impede enviar vazio */}
            <label className="flex flex-col gap-2 text-sm font-medium text-texto/70">Nome
                <input name="nome" required maxLength={100} disabled={enviando} className={campo} />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-texto/70">E-mail
                <input name="email" type="email" required maxLength={150} disabled={enviando} className={campo} />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-texto/70">Telefone
                <input name="telefone" type="tel" maxLength={30} disabled={enviando} className={campo} />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-texto/70">Mensagem
                <textarea name="mensagem" required minLength={10} maxLength={2000} disabled={enviando} className={`${campo} h-32 py-2`} />
            </label>

            {/* honeypot: campo escondido. Pessoas não veem nem preenchem; robôs preenchem tudo */}
            <div className="absolute -left-[9999px]" aria-hidden="true">
                <label>Não preencha este campo
                    <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
            </div>

            {/* consentimento exigido pela LGPD */}
            <label className="flex items-start gap-3 text-sm text-texto/70">
                <input name="consentimento" type="checkbox" required disabled={enviando} className="mt-1 size-4 accent-marca" />
                <span>
                    Concordo com a{" "}
                    <Link href="/privacidade" className="text-marca underline">Política de Privacidade</Link>.
                </span>
            </label>

            <button type="submit" disabled={enviando} className="h-11 rounded-sm bg-marca px-5 text-sm font-medium text-fundo transition-colors hover:bg-marca/90 disabled:opacity-60">
                {enviando ? "Enviando..." : "Enviar mensagem"}
            </button>

            {/* role="status" faz leitores de tela anunciarem o resultado */}
            {estado === "ok" && (
                <p role="status" className="text-sm font-medium text-destaque">
                    Mensagem enviada! Responderemos em breve.
                </p>
            )}
            {estado === "erro" && (
                <div role="alert" className="flex flex-col gap-2 text-sm">
                    <p className="font-medium text-texto">{mensagemErro}</p>
                    <a href={whatsapp} target="_blank" rel="noopener" className="text-marca underline">
                        Prefere falar pelo WhatsApp?
                    </a>
                </div>
            )}
        </form>
    );
}
