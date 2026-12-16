import { site } from "../../../config/site";
import { esquemaContato, escapar } from "../../../lib/contato";
import { passouDoLimite } from "../../../lib/limite";

const TAMANHO_MAXIMO = 10_000; //máximo de bytes da requisição

const responder = (corpo, status = 200) => Response.json(corpo, { status });
//corpo = objeto, status = 200, 400, 429, 500, 503, ...

// POST /api/contato -> recebe os dados 
export async function POST(request) {
    const texto = await request.text(); //await -> espera resposta assinc 
    if (texto.length > TAMANHO_MAXIMO) return responder({ erro: "Mensagem muito grande." }, 413); //recusa corpos enormes

    let dados; //let -> variável que pode ser reatribuída != const ou var
    try {
        dados = JSON.parse(texto);
    } catch {
        return responder({ erro: "Requisição inválida." }, 400); //bad request
    }

    //honeypot: campo invisível que bots preenchem, humanos não
    if (dados.website) return responder({ ok: true });

    // limita requesições por ip
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "desconhecido";
    if (passouDoLimite(ip)) {
        return responder({ erro: "Muitas tentativas. Tente de novo em alguns minutos." }, 429); //excedeu limite de requisições
    }

    //valida os campos
    const resultado = esquemaContato.safeParse(dados);
    if (!resultado.success) {
        return responder({ erro: resultado.error.issues[0].message }, 400); 
    }
    const { nome, email, telefone, mensagem } = resultado.data;

    //confere se o envio de e-mail está configurado
    const chave = process.env.MAILERSEND_API_KEY;
    const remetente = process.env.CONTATO_REMETENTE; //o MailerSend exige um remetente de domínio verificado
    const destino = process.env.CONTATO_DESTINO || site.contato.email;
    if (!chave || !remetente) return responder({ erro: "O envio por e-mail ainda não está configurado." }, 503); //servico invalido

    //o reply_to é o e-mail do visitante, então ao clicar em "Responder", já vai pra ele
    try {
        const resposta = await fetch("https://api.mailersend.com/v1/email", {
            method: "POST",
            headers: { Authorization: `Bearer ${chave}`, "Content-Type": "application/json" }, //a chave vai no cabeçalho
            body: JSON.stringify({
                from: { email: remetente, name: site.nome },
                to: [{ email: destino }],
                reply_to: { email, name: nome },
                subject: `Novo contato pelo site: ${nome}`,
                text: `Nome: ${nome}\nE-mail: ${email}\nTelefone: ${telefone || "não informado"}\n\n${mensagem}`,
                html:
                    `<p><strong>Nome:</strong> ${escapar(nome)}</p>` +
                    `<p><strong>E-mail:</strong> ${escapar(email)}</p>` +
                    `<p><strong>Telefone:</strong> ${escapar(telefone) || "não informado"}</p>` +
                    `<p style="white-space:pre-wrap">${escapar(mensagem)}</p>`,
            }),
        });
        //o MailerSend responde 202 quando aceita o e-mail; qualquer outro código é falha
        if (!resposta.ok) throw new Error(`MailerSend respondeu ${resposta.status}: ${await resposta.text()}`);
    } catch (erro) {
        console.error("Falha ao enviar o contato:", erro); // o detalhe fica só no log do servidor
        return responder({ erro: "Não foi possível enviar agora." }, 500); //falha interna do servidor
    }

    return responder({ ok: true });
}
