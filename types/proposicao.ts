export interface ProposicaoDetalhada {
    id: number;
    uri: string;
    siglaTipo: string;
    codTipo: number;
    numero: number;
    ano: number;
    ementa: string;
    dataApresentacao: string;
    uriOrgaoNumerador: string;
    ementaDetalhada?: string;
    keywords: string;
    urlInteiroTeor: string;
    uriAutores: string;
    descricaoTipo: string;
    statusProposicao: {
        dataHora: string;
        sequencia: number;
        siglaOrgao: string;
        uriOrgao: string;
        regime: string;
        descricaoTramitacao: string;
        idSituacao: number;
        descricaoSituacao: string;
        despacho: string;
        url: string;
        ambito: string;
        apreciacao: string;
    };
}

export interface Tramitacao {
    dataHora: string;
    sequencia: number;
    siglaOrgao: string;
    uriOrgao: string;
    regime: string;
    descricaoTramitacao: string;
    idSituacao: number;
    descricaoSituacao: string;
    despacho: string;
    url: string;
}

export interface Autor {
    nome: string;
    idDeputado?: number;
    uri: string;
    siglaPartido?: string;
    siglaUf?: string;
    tipo: string;
    ordem: number;
    urlFoto?: string;
}

export interface VotacaoResumo {
    id: string;
    uri: string;
    data: string;
    dataHoraRegistro: string;
    siglaOrgao: string;
    uriOrgao: string;
    descricao: string;
    aprovacao: number; // 0: rejeitada, 1: aprovada, null: indiferente
}

export interface Tema {
    codTema: number;
    tema: string;
    relevancia: number;
}

export interface ProposicaoResponse {
    dados: ProposicaoDetalhada[];
}

export interface TramitacaoResponse {
    dados: Tramitacao[];
}

export interface AutorResponse {
    dados: Autor[];
}

export interface VotacaoResponse {
    dados: VotacaoResumo[];
}

export interface TemasResponse {
    dados: Tema[];
}
