import { NextRequest, NextResponse } from 'next/server';
import { fetchFromCamaraAPI } from '@/lib/api-client';
import { OrientacoesResponse } from '@/types/votacao';

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const id = params.id;

        const data = await fetchFromCamaraAPI<OrientacoesResponse>(`/votacoes/${id}/orientacoes`);

        return NextResponse.json({
            success: true,
            orientacoes: data.dados,
        });
    } catch (error) {
        console.error('Erro ao buscar orientações da votação:', error);
        return NextResponse.json(
            {
                success: false,
                error: 'Erro ao buscar orientações da votação',
                message: error instanceof Error ? error.message : 'Erro desconhecido',
            },
            { status: 500 }
        );
    }
}
