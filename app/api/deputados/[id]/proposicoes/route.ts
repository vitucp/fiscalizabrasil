import { NextRequest, NextResponse } from 'next/server';
import { fetchFromCamaraAPI } from '@/lib/api-client';

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const id = params.id;
        const data = await fetchFromCamaraAPI<{ dados: any[] }>(`/proposicoes?idDeputadoAutor=${id}&ordenarPor=id&ordem=DESC&itens=50`);

        return NextResponse.json({
            success: true,
            proposicoes: data.dados,
        });
    } catch (error) {
        console.error('Erro ao buscar proposições do autor:', error);
        return NextResponse.json(
            { success: false, error: 'Erro ao buscar proposições' },
            { status: 500 }
        );
    }
}
