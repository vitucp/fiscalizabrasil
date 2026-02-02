const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://dadosabertos.camara.leg.br/api/v2';

export async function fetchFromCamaraAPI<T>(endpoint: string): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;

    const response = await fetch(url, {
        headers: {
            'Accept': 'application/json',
        },
        next: {
            revalidate: 3600, // Cache por 1 hora
        },
    });

    if (!response.ok) {
        throw new Error(`Erro ao buscar dados: ${response.statusText}`);
    }

    return response.json();
}
