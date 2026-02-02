import { NextRequest, NextResponse } from 'next/server';
import { fetchFromCamaraAPI } from '@/lib/api-client';

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const id = params.id;
        const data = await fetchFromCamaraAPI<{ dados: any[] }>(`/proposicoes/${id}/tramitacoes`);

        return NextResponse.json({
            success: true,
            tramitacoes: data.dados,
        });
    } catch (error) {
        console.error('Erro ao buscar tramitações:', error);
        return NextResponse.json(
            { success: false, error: 'Erro ao buscar tramitações' },
            { status: 500 }
        );
    }
}
