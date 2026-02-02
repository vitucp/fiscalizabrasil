import { NextRequest, NextResponse } from 'next/server';
import { fetchFromCamaraAPI } from '@/lib/api-client';
import { DespesasResponse } from '@/types/despesa';

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const id = params.id;
        const searchParams = request.nextUrl.searchParams;
        const ano = searchParams.get('ano') || new Date().getFullYear().toString();
        const itens = searchParams.get('itens') || '100'; // Increase limit to analyze more data

        const endpoint = `/deputados/${id}/despesas?ano=${ano}&itens=${itens}&ordem=DESC&ordenarPor=dataDocumento`;
        const data = await fetchFromCamaraAPI<DespesasResponse>(endpoint);

        return NextResponse.json({
            success: true,
            despesas: data.dados,
            links: data.links
        });
    } catch (error) {
        console.error('Erro ao buscar despesas do deputado:', error);
        return NextResponse.json(
            {
                success: false,
                error: 'Erro ao buscar despesas do deputado',
                message: error instanceof Error ? error.message : 'Erro desconhecido',
            },
            { status: 500 }
        );
    }
}
