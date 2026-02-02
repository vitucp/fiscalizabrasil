import { NextRequest, NextResponse } from 'next/server';
import { fetchFromCamaraAPI } from '@/lib/api-client';
import { DeputadoDetalhado } from '@/types/deputado-detalhado';

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const id = params.id;

        const data = await fetchFromCamaraAPI<{ dados: DeputadoDetalhado }>(`/deputados/${id}`);

        return NextResponse.json({
            success: true,
            deputado: data.dados,
        });
    } catch (error) {
        console.error('Erro ao buscar detalhes do deputado:', error);
        return NextResponse.json(
            {
                success: false,
                error: 'Erro ao buscar detalhes do deputado',
                message: error instanceof Error ? error.message : 'Erro desconhecido',
            },
            { status: 500 }
        );
    }
}
