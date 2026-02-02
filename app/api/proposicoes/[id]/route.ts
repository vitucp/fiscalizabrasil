import { NextRequest, NextResponse } from 'next/server';
import { fetchFromCamaraAPI } from '@/lib/api-client';
import { Proposicao } from '@/types/votacao';

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const id = params.id;

        const data = await fetchFromCamaraAPI<{ dados: Proposicao }>(`/proposicoes/${id}`);

        return NextResponse.json({
            success: true,
            proposicao: data.dados,
        });
    } catch (error) {
        console.error('Erro ao buscar proposição:', error);
        return NextResponse.json(
            {
                success: false,
                error: 'Erro ao buscar proposição',
                message: error instanceof Error ? error.message : 'Erro desconhecido',
            },
            { status: 500 }
        );
    }
}
