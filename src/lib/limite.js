// Limite de envios por IP, guardado na memória do servidor.
// Serve bem para um site pequeno. Depois dá para trocar por um Redis (ex.: Upstash).
const registros = new Map(); // ip -> lista de horários dos envios

export function passouDoLimite(ip, maximo = 3, janelaMs = 10 * 60 * 1000) {
    const agora = Date.now();
    // só mantém os envios dentro da janela de tempo
    const recentes = (registros.get(ip) ?? []).filter((t) => agora - t < janelaMs);

    if (recentes.length >= maximo) {
        registros.set(ip, recentes);
        return true;
    }

    recentes.push(agora);
    registros.set(ip, recentes);

    // limpeza ocasional, para o Map não crescer para sempre
    if (registros.size > 1000) {
        for (const [chave, lista] of registros) {
            if (lista.every((t) => agora - t >= janelaMs)) registros.delete(chave);
        }
    }
    return false;
}
