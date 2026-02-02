import { NextRequest, NextResponse } from 'next/server';
import { fetchFromCamaraAPI } from '@/lib/api-client';
import { VotosResponse } from '@/types/votacao';

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const id = params.id;

        const data = await fetchFromCamaraAPI<VotosResponse>(`/votacoes/${id}/votos`);

        return NextResponse.json({
            success: true,
            total: data.dados.length,
            votos: data.dados,
        });
    } catch (error) {
        console.error('Erro ao buscar votos:', error);
        return NextResponse.json(
            {
                success: false,
                error: 'Erro ao buscar votos',
                message: error instanceof Error ? error.message : 'Erro desconhecido',
            },
            { status: 500 }
        );
    }
}
