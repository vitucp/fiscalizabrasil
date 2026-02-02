'use client';

import { TrendingDown, TrendingUp, Gauge, Info } from 'lucide-react';

interface EfficiencyIndexProps {
    totalGasto: number;
    mesesComGasto: number;
}

export function EfficiencyIndex({ totalGasto, mesesComGasto }: EfficiencyIndexProps) {
    const REF_MEDIA_MENSAL = 35000; // Média de referência (simulada)
    const mediaMensal = mesesComGasto > 0 ? totalGasto / mesesComGasto : 0;

    const index = (mediaMensal / REF_MEDIA_MENSAL) * 100;
    const isHigh = index > 100;

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
        }).format(value);
    };

    return (
        <div className="glass-effect rounded-2xl p-8 border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
                <Gauge className="h-24 w-24" />
            </div>

            <div className="flex items-center gap-2 mb-6 text-gray-400">
                <h3 className="text-sm font-black uppercase tracking-widest">Índice de Eficiência de Gastos</h3>
                <div className="group relative">
                    <Info className="h-4 w-4" />
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-dark-card border border-white/10 rounded-lg text-[10px] invisible group-hover:visible z-30">
                        Compara a média mensal do deputado com a média nacional estimada de R$ 35.000,00.
                    </div>
                </div>
            </div>

            <div className="flex items-end gap-4 mb-6">
                <div className="text-5xl font-black text-white">
                    {index.toFixed(1)}%
                </div>
                <div className={`flex items-center gap-1 text-sm font-bold mb-2 ${isHigh ? 'text-red-400' : 'text-green-400'}`}>
                    {isHigh ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                    {isHigh ? 'Acima da média' : 'Abaixo da média'}
                </div>
            </div>

            <div className="space-y-4">
                <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden">
                    <div
                        className={`h-full transition-all duration-1000 ${isHigh ? 'bg-red-500' : 'bg-green-500'}`}
                        style={{ width: `${Math.min(index, 100)}%` }}
                    />
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs font-medium">
                    <div>
                        <p className="text-gray-500 mb-1">Média Mensal do Deputado</p>
                        <p className="text-lg font-bold">{formatCurrency(mediaMensal)}</p>
                    </div>
                    <div>
                        <p className="text-gray-500 mb-1">Média de Referência</p>
                        <p className="text-lg font-bold text-gray-300">{formatCurrency(REF_MEDIA_MENSAL)}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
