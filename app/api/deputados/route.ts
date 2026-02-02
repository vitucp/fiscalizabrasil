import { NextRequest, NextResponse } from 'next/server';
import { fetchFromCamaraAPI } from '@/lib/api-client';
import { DeputadosResponse, Deputado } from '@/types/deputado';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const nome = searchParams.get('nome');
        const partido = searchParams.get('partido');
        const uf = searchParams.get('uf');

        // Buscar todos os deputados da API
        const data = await fetchFromCamaraAPI<DeputadosResponse>('/deputados');

        let deputados = data.dados;

        // Aplicar filtros
        if (nome) {
            const nomeNormalizado = nome.toLowerCase();
            deputados = deputados.filter(dep =>
                dep.nome.toLowerCase().includes(nomeNormalizado)
            );
        }

        if (partido) {
            deputados = deputados.filter(dep =>
                dep.siglaPartido.toUpperCase() === partido.toUpperCase()
            );
        }

        if (uf) {
            deputados = deputados.filter(dep =>
                dep.siglaUf.toUpperCase() === uf.toUpperCase()
            );
        }

        return NextResponse.json({
            success: true,
            total: deputados.length,
            deputados,
        });
    } catch (error) {
        console.error('Erro na API de deputados:', error);
        return NextResponse.json(
            {
                success: false,
                error: 'Erro ao buscar deputados',
                message: error instanceof Error ? error.message : 'Erro desconhecido',
            },
            { status: 500 }
        );
    }
}
