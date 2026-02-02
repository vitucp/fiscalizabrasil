import { NextRequest, NextResponse } from 'next/server';
import { fetchFromCamaraAPI } from '@/lib/api-client';
import { ProposicaoResponse } from '@/types/proposicao';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const q = searchParams.get('q');
        const siglaTipo = searchParams.get('siglaTipo');
        const ano = searchParams.get('ano');
        const pagina = searchParams.get('pagina') || '1';

        let endpoint = `/proposicoes?itens=20&pagina=${pagina}&ordem=DESC&ordenarPor=id`;

        if (q) endpoint += `&keywords=${encodeURIComponent(q)}`;
        if (siglaTipo) endpoint += `&siglaTipo=${siglaTipo}`;
        if (ano) endpoint += `&ano=${ano}`;

        const data = await fetchFromCamaraAPI<ProposicaoResponse>(endpoint);

        // Enriquecer com dados de status (regime, etc) em paralelo para habilitar os selos de urgência
        const enrichedProposicoes = await Promise.all(
            data.dados.map(async (prop) => {
                try {
                    const detail = await fetchFromCamaraAPI<{ dados: any }>(`/proposicoes/${prop.id}`);
                    return {
                        ...prop,
                        statusProposicao: detail.dados.statusProposicao
                    };
                } catch (e) {
                    return prop;
                }
            })
        );

        return NextResponse.json({
            success: true,
            proposicoes: enrichedProposicoes,
        });
    } catch (error) {
        console.error('Erro ao buscar proposições:', error);
        return NextResponse.json(
            { success: false, error: 'Erro ao buscar proposições' },
            { status: 500 }
        );
    }
}
