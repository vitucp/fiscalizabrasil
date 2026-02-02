'use client';

import { Deputado } from '@/types/deputado';
import { DeputadoCard, DeputadoCardSkeleton } from './DeputadoCard';
import { SearchX } from 'lucide-react';

interface DeputadoGridProps {
    deputados: Deputado[];
    isLoading?: boolean;
}

export function DeputadoGrid({ deputados, isLoading }: DeputadoGridProps) {
    if (isLoading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {Array.from({ length: 8 }).map((_, i) => (
                    <DeputadoCardSkeleton key={i} />
                ))}
            </div>
        );
    }

    if (deputados.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-16 text-center">
                <SearchX className="h-16 w-16 text-gray-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-300 mb-2">
                    Nenhum deputado encontrado
                </h3>
                <p className="text-gray-400 max-w-md">
                    Tente ajustar os filtros ou buscar por outro termo.
                </p>
            </div>
        );
    }

    return (
        <div>
            <div className="mb-6 text-sm text-gray-400">
                Encontrados <span className="text-primary font-semibold">{deputados.length}</span> deputado{deputados.length !== 1 ? 's' : ''}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {deputados.map((deputado) => (
                    <DeputadoCard key={deputado.id} deputado={deputado} />
                ))}
            </div>
        </div>
    );
}
