import { NextRequest, NextResponse } from 'next/server';
import { fetchFromCamaraAPI } from '@/lib/api-client';

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const id = params.id;
        const data = await fetchFromCamaraAPI<{ dados: any[] }>(`/deputados/${id}/orgaos`);

        return NextResponse.json({
            success: true,
            orgaos: data.dados,
        });
    } catch (error) {
        console.error('Erro ao buscar órgãos:', error);
        return NextResponse.json(
            { success: false, error: 'Erro ao buscar órgãos' },
            { status: 500 }
        );
    }
}
