'use client';

import { Filter, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FilterPanelProps {
    partido: string;
    uf: string;
    onPartidoChange: (value: string) => void;
    onUfChange: (value: string) => void;
    onClear: () => void;
    className?: string;
}

const PARTIDOS = [
    'MDB', 'PL', 'PP', 'PSDB', 'PT', 'PDT', 'REPUBLICANOS',
    'UNIÃO', 'PSB', 'PSD', 'PODE', 'CIDADANIA', 'PSOL',
    'PCdoB', 'NOVO', 'AVANTE', 'SOLIDARIEDADE', 'REDE', 'PV'
].sort();

const UFS = [
    'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO',
    'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI',
    'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
];

export function FilterPanel({
    partido,
    uf,
    onPartidoChange,
    onUfChange,
    onClear,
    className
}: FilterPanelProps) {
    const hasFilters = partido || uf;

    return (
        <div className={cn("space-y-4", className)}>
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <Filter className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-semibold">Filtros</h3>
                </div>
                {hasFilters && (
                    <button
                        onClick={onClear}
                        className="flex items-center gap-1 text-sm text-gray-400 hover:text-primary transition-colors"
                    >
                        <X className="h-4 w-4" />
                        Limpar
                    </button>
                )}
            </div>

            <div className="space-y-4">
                {/* Filtro de Partido */}
                <div>
                    <label htmlFor="partido-filter" className="block text-sm font-medium text-gray-300 mb-2">
                        Partido
                    </label>
                    <select
                        id="partido-filter"
                        value={partido}
                        onChange={(e) => onPartidoChange(e.target.value)}
                        className={cn(
                            "w-full px-4 py-3 rounded-lg",
                            "glass-effect text-white",
                            "focus-ring transition-all",
                            "cursor-pointer"
                        )}
                    >
                        <option value="">Todos os partidos</option>
                        {PARTIDOS.map(p => (
                            <option key={p} value={p} className="bg-dark-card">
                                {p}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Filtro de UF */}
                <div>
                    <label htmlFor="uf-filter" className="block text-sm font-medium text-gray-300 mb-2">
                        Estado (UF)
                    </label>
                    <select
                        id="uf-filter"
                        value={uf}
                        onChange={(e) => onUfChange(e.target.value)}
                        className={cn(
                            "w-full px-4 py-3 rounded-lg",
                            "glass-effect text-white",
                            "focus-ring transition-all",
                            "cursor-pointer"
                        )}
                    >
                        <option value="">Todos os estados</option>
                        {UFS.map(u => (
                            <option key={u} value={u} className="bg-dark-card">
                                {u}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
}
