import { NextRequest, NextResponse } from 'next/server';
import { fetchFromCamaraAPI } from '@/lib/api-client';
import { DespesasResponse } from '@/types/deputado-detalhado';

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const id = params.id;
        const searchParams = request.nextUrl.searchParams;
        const ano = searchParams.get('ano') || new Date().getFullYear().toString();
        const mes = searchParams.get('mes');

        let endpoint = `/deputados/${id}/despesas?ano=${ano}&ordem=ASC&ordenarPor=ano`;
        if (mes) {
            endpoint += `&mes=${mes}`;
        }

        const data = await fetchFromCamaraAPI<DespesasResponse>(endpoint);

        return NextResponse.json({
            success: true,
            total: data.dados.length,
            despesas: data.dados,
        });
    } catch (error) {
        console.error('Erro ao buscar despesas:', error);
        return NextResponse.json(
            {
                success: false,
                error: 'Erro ao buscar despesas',
                message: error instanceof Error ? error.message : 'Erro desconhecido',
            },
            { status: 500 }
        );
    }
}
