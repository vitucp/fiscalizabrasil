'use client';

import { Despesa } from '@/types/deputado-detalhado';
import { Landmark, TrendingUp } from 'lucide-react';

interface TopProvidersProps {
    despesas: Despesa[];
}

export function TopProviders({ despesas }: TopProvidersProps) {
    // Agrupar por CNPJ
    const providersMap = despesas.reduce((acc, d) => {
        const key = d.cnpjCpfFornecedor;
        if (!acc[key]) {
            acc[key] = {
                cnpj: key,
                nome: d.nomeFornecedor,
                total: 0,
                count: 0
            };
        }
        acc[key].total += d.valorLiquido;
        acc[key].count += 1;
        return acc;
    }, {} as Record<string, { cnpj: string; nome: string; total: number; count: number }>);

    const sortedProviders = Object.values(providersMap)
        .sort((a, b) => b.total - a.total)
        .slice(0, 5);

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
        }).format(value);
    };

    if (sortedProviders.length === 0) return null;

    return (
        <div className="space-y-4">
            <h3 className="text-lg font-black mb-4 flex items-center gap-2">
                <Landmark className="h-5 w-5 text-primary" />
                Maiores Recebedores (Top 5)
            </h3>
            <div className="space-y-3">
                {sortedProviders.map((provider, i) => (
                    <div key={provider.cnpj} className="bg-white/5 border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-colors">
                        <div className="flex justify-between items-start mb-2">
                            <div className="flex-1 min-w-0">
                                <p className="font-bold text-white truncate pr-4">{provider.nome}</p>
                                <p className="text-[10px] text-gray-500 font-mono">{provider.cnpj}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm font-black text-primary">{formatCurrency(provider.total)}</p>
                                <p className="text-[10px] text-gray-500">{provider.count} notas fiscais</p>
                            </div>
                        </div>
                        {/* Progress Bar simulada */}
                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-primary/40"
                                style={{ width: `${(provider.total / sortedProviders[0].total) * 100}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
