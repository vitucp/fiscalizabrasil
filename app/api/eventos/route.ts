import { NextRequest, NextResponse } from 'next/server';
import { fetchFromCamaraAPI } from '@/lib/api-client';
import { EventosResponse } from '@/types/evento';

export async function GET(request: NextRequest) {
    try {
        const today = new Date().toISOString().split('T')[0];

        // Buscar eventos de hoje em diante (próximos 7 dias)
        const nextWeek = new Date();
        nextWeek.setDate(nextWeek.getDate() + 7);
        const endDate = nextWeek.toISOString().split('T')[0];

        const endpoint = `/eventos?dataInicio=${today}&dataFim=${endDate}&ordem=ASC&ordenarPor=dataHoraInicio&itens=10`;

        const data = await fetchFromCamaraAPI<EventosResponse>(endpoint);

        return NextResponse.json({
            success: true,
            total: data.dados.length,
            eventos: data.dados,
        });
    } catch (error) {
        console.error('Erro ao buscar eventos:', error);
        return NextResponse.json(
            {
                success: false,
                error: 'Erro ao buscar eventos',
                message: error instanceof Error ? error.message : 'Erro desconhecido',
            },
            { status: 500 }
        );
    }
}
