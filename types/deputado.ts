export interface Deputado {
    id: number;
    uri: string;
    nome: string;
    siglaPartido: string;
    uriPartido: string;
    siglaUf: string;
    idLegislatura: number;
    urlFoto: string;
    email: string;
}

export interface DeputadosResponse {
    dados: Deputado[];
    links: Array<{
        rel: string;
        href: string;
    }>;
}
