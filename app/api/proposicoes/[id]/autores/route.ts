import { NextRequest, NextResponse } from 'next/server';
import { fetchFromCamaraAPI } from '@/lib/api-client';

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const id = params.id;
        const data = await fetchFromCamaraAPI<{ dados: any[] }>(`/proposicoes/${id}/autores`);

        // Enriquecer dados dos autores extraindo o ID do deputado da URI
        const autores = data.dados.map(autor => {
            if (autor.uri && autor.uri.includes('/deputados/')) {
                const idDeputado = autor.uri.split('/').pop();
                return {
                    ...autor,
                    idDeputado: idDeputado ? parseInt(idDeputado) : undefined
                };
            }
            return autor;
        });

        return NextResponse.json({
            success: true,
            autores: autores,
        });
    } catch (error) {
        console.error('Erro ao buscar autores:', error);
        return NextResponse.json(
            { success: false, error: 'Erro ao buscar autores' },
            { status: 500 }
        );
    }
}
