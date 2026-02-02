export interface Votacao {
    id: string;
    uri: string;
    data: string;
    dataHoraRegistro: string;
    siglaOrgao: string;
    uriOrgao: string;
    uriEvento: string;
    proposicaoObjeto: string;
    uriProposicaoObjeto: string;
    descricao: string;
    aprovacao: number;
    ultimaApresentacaoProposicao?: {
        uri: string;
        descricao: string;
    };
}

export interface VotacaoDetalhada extends Votacao {
    descUltimaAberturaVotacao: string;
    objetosPossiveis: Array<{
        codTipo: number;
        siglaTipo: string;
        numero: number;
        ano: number;
        uri: string;
    }>;
}

export interface Voto {
    deputado: {
        id: number;
        uri: string;
        nome: string;
        siglaPartido: string;
        siglaUf: string;
        urlFoto: string;
    };
    tipoVoto: string;
    dataRegistroVoto: string;
}

export interface Proposicao {
    id: number;
    uri: string;
    siglaTipo: string;
    numero: number;
    ano: number;
    ementa: string;
    dataApresentacao: string;
    uriAutores: string;
    statusProposicao: {
        dataHora: string;
        sequencia: number;
        siglaOrgao: string;
        uriOrgao: string;
        regime: string;
        descricaoTramitacao: string;
        descricaoSituacao: string;
        despacho: string;
        url: string;
        ambito: string;
    };
    uriOrgaoNumerador: string;
    keywords: string;
    urlInteiroTeor: string;
}

export interface VotacoesResponse {
    dados: Votacao[];
    links: Array<{
        rel: string;
        href: string;
    }>;
}

export interface VotosResponse {
    dados: Voto[];
    links: Array<{
        rel: string;
        href: string;
    }>;
}

export interface Orientacao {
    siglaPartidoBloco: string;
    uriPartidoBloco: string;
    codTipoLideranca: string;
    siglaOrgao: string;
    uriOrgao: string;
    orientacaoVoto: string;
    dataRegistro: string;
}

export interface OrientacoesResponse {
    dados: Orientacao[];
    links: Array<{
        rel: string;
        href: string;
    }>;
}
