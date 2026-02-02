import { NextRequest, NextResponse } from 'next/server';
import { fetchFromCamaraAPI } from '@/lib/api-client';

export async function GET(request: NextRequest) {
    try {
        // Obter as 50 proposições mais recentes para analisar tendências
        const data = await fetchFromCamaraAPI<{ dados: any[] }>(`/proposicoes?itens=100&ordem=DESC&ordenarPor=id`);

        const keywordsCount: Record<string, number> = {};

        data.dados.forEach(prop => {
            if (prop.keywords) {
                const words = prop.keywords.split(',').map((w: string) => w.trim().toLowerCase());
                words.forEach((w: string) => {
                    if (w.length > 3) { // Ignorar palavras muito curtas
                        keywordsCount[w] = (keywordsCount[w] || 0) + 1;
                    }
                });
            }
        });

        // Transformar em array e ordenar
        const trending = Object.entries(keywordsCount)
            .map(([label, value]) => ({ label, value }))
            .sort((a, b) => b.value - a.value)
            .slice(0, 10);

        return NextResponse.json({
            success: true,
            trending
        });
    } catch (error) {
        console.error('Erro ao gerar trending topics:', error);
        return NextResponse.json({ success: false, error: 'Erro ao gerar tendências' }, { status: 500 });
    }
}
