export interface DeputadoDetalhado {
    id: number;
    uri: string;
    nomeCivil: string;
    cpf: string;
    sexo: string;
    dataNascimento: string;
    dataFalecimento?: string;
    ufNascimento: string;
    municipioNascimento: string;
    escolaridade: string;
    redeSocial?: string[];
    urlWebsite?: string;
    ultimoStatus: {
        id: number;
        uri: string;
        nome: string;
        siglaPartido: string;
        uriPartido: string;
        siglaUf: string;
        idLegislatura: number;
        urlFoto: string;
        email: string;
        data: string;
        nomeEleitoral: string;
        gabinete: {
            nome: string;
            predio: string;
            sala: string;
            andar: string;
            telefone: string;
            email: string;
        };
        situacao: string;
        condicaoEleitoral: string;
    };
}

export interface Ocupacao {
    titulo: string;
    entidade: string;
    entidadeUF: string;
    entidadePais: string;
    anoInicio: number;
    anoFim?: number;
}

export interface OrgaoParticipacao {
    idOrgao: number;
    siglaOrgao: string;
    nomeOrgao: string;
    titulo: string;
    dataInicio: string;
    dataFim?: string;
}

export interface ProposicaoAutor {
    id: number;
    uri: string;
    siglaTipo: string;
    codTipo: number;
    numero: number;
    ano: number;
    ementa: string;
}

export interface Despesa {
    ano: number;
    mes: number;
    tipoDespesa: string;
    codDocumento: number;
    tipoDocumento: string;
    codTipoDocumento: number;
    dataDocumento: string;
    numDocumento: string;
    valorDocumento: number;
    urlDocumento: string;
    nomeFornecedor: string;
    cnpjCpfFornecedor: string;
    valorLiquido: number;
    valorGlosa: number;
    numRessarcimento: string;
    codLote: number;
    parcela: number;
}

export interface DespesasResponse {
    dados: Despesa[];
    links: Array<{
        rel: string;
        href: string;
    }>;
}

export interface DespesaPorCategoria {
    categoria: string;
    valor: number;
    quantidade: number;
}

export interface DespesaPorMes {
    mes: string;
    valor: number;
}
