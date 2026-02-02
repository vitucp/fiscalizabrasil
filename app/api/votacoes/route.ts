import { NextRequest, NextResponse } from 'next/server';
import { fetchFromCamaraAPI } from '@/lib/api-client';
import { VotacoesResponse } from '@/types/votacao';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const dataInicio = searchParams.get('dataInicio');
        const dataFim = searchParams.get('dataFim');

        // Por padrão, buscar últimos 30 dias
        const hoje = new Date();
        const umMesAtras = new Date();
        umMesAtras.setDate(hoje.getDate() - 30);

        const dataInicioFormatada = dataInicio || umMesAtras.toISOString().split('T')[0];
        const dataFimFormatada = dataFim || hoje.toISOString().split('T')[0];

        const endpoint = `/votacoes?dataInicio=${dataInicioFormatada}&dataFim=${dataFimFormatada}&ordem=DESC&ordenarPor=dataHoraRegistro&itens=20`;

        const data = await fetchFromCamaraAPI<VotacoesResponse>(endpoint);

        return NextResponse.json({
            success: true,
            total: data.dados.length,
            votacoes: data.dados,
        });
    } catch (error) {
        console.error('Erro ao buscar votações:', error);
        return NextResponse.json(
            {
                success: false,
                error: 'Erro ao buscar votações',
                message: error instanceof Error ? error.message : 'Erro desconhecido',
            },
            { status: 500 }
        );
    }
}
