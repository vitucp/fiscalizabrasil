export interface Evento {
    id: number;
    uri: string;
    dataHoraInicio: string;
    dataHoraFim: string;
    situacao: string;
    descricaoTipo: string;
    descricao: string;
    localCamara: {
        nome: string;
        predio: string;
        sala: string;
        andar: string;
    };
    orgaos: Array<{
        id: number;
        uri: string;
        sigla: string;
        nome: string;
        apelido: string;
    }>;
}

export interface EventosResponse {
    dados: Evento[];
    links: Array<{
        rel: string;
        href: string;
    }>;
}
