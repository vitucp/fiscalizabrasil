import { NextRequest, NextResponse } from 'next/server';
import { fetchFromCamaraAPI } from '@/lib/api-client';

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const id = params.id;
        const data = await fetchFromCamaraAPI<{ dados: any[] }>(`/proposicoes/${id}/votacoes?ordenarPor=dataHoraRegistro&ordem=DESC`);

        return NextResponse.json({
            success: true,
            votacoes: data.dados,
        });
    } catch (error) {
        console.error('Erro ao buscar votações vinculadas:', error);
        return NextResponse.json(
            { success: false, error: 'Erro ao buscar votações' },
            { status: 500 }
        );
    }
}
