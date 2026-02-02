'use client';

import { useState, useMemo } from 'react';
import { Despesa } from '@/types/despesa';
import {
    AlertTriangle,
    TrendingUp,
    DollarSign,
    Search,
    AlertCircle,
    Fuel,
    Utensils,
    Building,
    FileText
} from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface MonitorGastosProps {
    despesas: Despesa[];
}

export function MonitorGastos({ despesas }: MonitorGastosProps) {
    const [filtro, setFiltro] = useState('');

    // Análise de Irregularidades
    const analise = useMemo(() => {
        if (!despesas) return { suspeitas: [], totalGasto: 0, topFornecedores: [] };

        let suspeitas: any[] = [];
        let totalGasto = 0;
        let fornecedores: { [key: string]: { nome: string, valor: number, count: number } } = {};

        // Agrupamento por dia para verificar duplicidade
        const gastosPorDia: { [key: string]: Despesa[] } = {};

        despesas.forEach(d => {
            totalGasto += d.valorLiquido;

            // Agrupar Fornecedores
            if (!fornecedores[d.cnpjCpfFornecedor]) {
                fornecedores[d.cnpjCpfFornecedor] = { nome: d.nomeFornecedor, valor: 0, count: 0 };
            }
            fornecedores[d.cnpjCpfFornecedor].valor += d.valorLiquido;
            fornecedores[d.cnpjCpfFornecedor].count += 1;

            // Agrupar por data (apenas parte YYYY-MM-DD)
            const dia = d.dataDocumento.split('T')[0];
            if (!gastosPorDia[dia]) gastosPorDia[dia] = [];
            gastosPorDia[dia].push(d);

            // Regra 3: Valores muito altos (ex: > R$ 5.000 em uma única nota de refeição ou taxi)
            if (d.tipoDespesa.toLowerCase().includes('alimentação') && d.valorLiquido > 200) {
                suspeitas.push({
                    tipo: 'Valor Alto em Alimentação',
                    descricao: `Refeição de R$ ${d.valorLiquido.toFixed(2)}`,
                    despesa: d,
                    nivel: 'medio'
                });
            }
        });

        // Regra 1: Abastecimento Duplicado/excessivo
        Object.entries(gastosPorDia).forEach(([dia, gastos]) => {
            const combustiveis = gastos.filter(g => g.tipoDespesa.toLowerCase().includes('combustíveis'));
            if (combustiveis.length > 3) { // Mais de 3 abastecimentos no mesmo dia
                const totalCombustivel = combustiveis.reduce((acc, curr) => acc + curr.valorLiquido, 0);
                suspeitas.push({
                    tipo: 'Múltiplos Abastecimentos',
                    descricao: `${combustiveis.length} abastecimentos no dia (${format(new Date(dia), 'dd/MM')}) totalizando R$ ${totalCombustivel.toFixed(2)}`,
                    despesa: combustiveis[0], // link para o primeiro
                    nivel: 'alto'
                });
            }
        });

        // Ordenar top fornecedores
        const topFornecedores = Object.values(fornecedores)
            .sort((a, b) => b.valor - a.valor)
            .slice(0, 5);

        return { suspeitas, totalGasto, topFornecedores };
    }, [despesas]);

    const filteredSuspeitas = analise.suspeitas.filter(s =>
        s.descricao.toLowerCase().includes(filtro.toLowerCase()) ||
        s.tipo.toLowerCase().includes(filtro.toLowerCase())
    );

    return (
        <div className="space-y-6">
            {/* Cards de Resumo */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-red-500/10 border border-red-500/20 p-6 rounded-2xl">
                    <div className="flex items-center gap-3 mb-2 text-red-400">
                        <AlertTriangle className="h-5 w-5" />
                        <h3 className="font-bold text-sm uppercase">Atipicidades Detectadas</h3>
                    </div>
                    <p className="text-3xl font-black text-white">{analise.suspeitas.length}</p>
                    <p className="text-xs text-red-300 mt-1">Gastos que fogem do padrão</p>
                </div>

                <div className="bg-primary/10 border border-primary/20 p-6 rounded-2xl">
                    <div className="flex items-center gap-3 mb-2 text-primary">
                        <DollarSign className="h-5 w-5" />
                        <h3 className="font-bold text-sm uppercase">Total Analisado (Ano)</h3>
                    </div>
                    <p className="text-3xl font-black text-white">
                        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(analise.totalGasto)}
                    </p>
                </div>

                <div className="bg-blue-500/10 border border-blue-500/20 p-6 rounded-2xl">
                    <div className="flex items-center gap-3 mb-2 text-blue-400">
                        <Building className="h-5 w-5" />
                        <h3 className="font-bold text-sm uppercase">Principal Fornecedor</h3>
                    </div>
                    {analise.topFornecedores.length > 0 ? (
                        <>
                            <p className="text-lg font-bold text-white truncate">{analise.topFornecedores[0].nome}</p>
                            <p className="text-xs text-blue-300">
                                Recebeu {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(analise.topFornecedores[0].valor)}
                            </p>
                        </>
                    ) : (
                        <p className="text-gray-500">Sem dados</p>
                    )}
                </div>
            </div>

            {/* Lista de Suspeitas */}
            <div className="glass-effect rounded-2xl border border-white/5 overflow-hidden">
                <div className="p-6 border-b border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="flex items-center gap-3">
                        <AlertCircle className="h-6 w-6 text-yellow-500" />
                        <h2 className="text-xl font-bold">Monitoramento de Irregularidades</h2>
                    </div>

                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                        <input
                            type="text"
                            placeholder="Filtrar alertas..."
                            className="w-full bg-dark-lighter border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-primary/50 transition-all"
                            value={filtro}
                            onChange={(e) => setFiltro(e.target.value)}
                        />
                    </div>
                </div>

                <div className="divide-y divide-white/5">
                    {filteredSuspeitas.length > 0 ? (
                        filteredSuspeitas.map((item, idx) => (
                            <div key={idx} className="p-6 hover:bg-white/5 transition-colors">
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className={`px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider ${item.nivel === 'alto' ? 'bg-red-500 text-dark' : 'bg-yellow-500 text-dark'
                                                }`}>
                                                {item.nivel === 'alto' ? 'Risco Alto' : 'Atenção'}
                                            </span>
                                            <span className="text-primary text-xs font-bold">{item.tipo}</span>
                                        </div>
                                        <h3 className="text-white font-medium mb-1">{item.descricao}</h3>
                                        <div className="flex items-center gap-4 text-xs text-gray-500 mt-2">
                                            <span className="flex items-center gap-1">
                                                <Building className="h-3 w-3" />
                                                {item.despesa.nomeFornecedor}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <FileText className="h-3 w-3" />
                                                Nota: {item.despesa.numDocumento}
                                            </span>
                                        </div>
                                    </div>
                                    <a
                                        href={item.despesa.urlDocumento}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-2 bg-white/5 rounded-lg hover:bg-primary hover:text-dark transition-all"
                                        title="Ver Nota Fiscal"
                                    >
                                        <FileText className="h-5 w-5" />
                                    </a>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="p-12 text-center text-gray-500">
                            <Utensils className="h-12 w-12 mx-auto mb-4 opacity-20" />
                            <p>Nenhuma irregularidade óbvia detectada nos registros recentes.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Top Fornecedores */}
            <div className="glass-effect rounded-2xl border border-white/5 p-6">
                <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    Maiores Fornecedores
                </h3>
                <div className="space-y-4">
                    {analise.topFornecedores.map((f, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                            <div className="flex items-center gap-4">
                                <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">
                                    {idx + 1}
                                </div>
                                <div>
                                    <p className="font-bold text-sm text-white">{f.nome}</p>
                                    <p className="text-xs text-gray-500">{f.count} transações</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-mono font-bold text-primary">
                                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(f.valor)}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
