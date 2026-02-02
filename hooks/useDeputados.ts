'use client';

import { useState, useEffect, useCallback } from 'react';
import { Deputado } from '@/types/deputado';

interface UseDeputadosResult {
    deputados: Deputado[];
    isLoading: boolean;
    error: string | null;
    total: number;
}

export function useDeputados(nome: string, partido: string, uf: string): UseDeputadosResult {
    const [deputados, setDeputados] = useState<Deputado[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [total, setTotal] = useState(0);

    const fetchDeputados = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        try {
            const params = new URLSearchParams();
            if (nome) params.append('nome', nome);
            if (partido) params.append('partido', partido);
            if (uf) params.append('uf', uf);

            const response = await fetch(`/api/deputados?${params.toString()}`);

            if (!response.ok) {
                throw new Error('Erro ao buscar deputados');
            }

            const data = await response.json();

            if (data.success) {
                setDeputados(data.deputados);
                setTotal(data.total);
            } else {
                throw new Error(data.message || 'Erro desconhecido');
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erro ao buscar deputados');
            setDeputados([]);
            setTotal(0);
        } finally {
            setIsLoading(false);
        }
    }, [nome, partido, uf]);

    useEffect(() => {
        // Debounce para busca por nome
        const timeoutId = setTimeout(() => {
            fetchDeputados();
        }, nome ? 300 : 0); // 300ms de debounce - mais responsivo

        return () => clearTimeout(timeoutId);
    }, [fetchDeputados, nome]);

    return { deputados, isLoading, error, total };
}
