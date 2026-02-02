import { NextRequest, NextResponse } from 'next/server';
import { fetchFromCamaraAPI } from '@/lib/api-client';
import { VotacaoDetalhada } from '@/types/votacao';

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const id = params.id;

        const data = await fetchFromCamaraAPI<{ dados: VotacaoDetalhada }>(`/votacoes/${id}`);

        return NextResponse.json({
            success: true,
            votacao: data.dados,
        });
    } catch (error) {
        console.error('Erro ao buscar detalhes da votação:', error);
        return NextResponse.json(
            {
                success: false,
                error: 'Erro ao buscar detalhes da votação',
                message: error instanceof Error ? error.message : 'Erro desconhecido',
            },
            { status: 500 }
        );
    }
}
