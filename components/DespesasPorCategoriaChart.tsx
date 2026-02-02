'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { DespesaPorCategoria } from '@/types/deputado-detalhado';

interface DespesasPorCategoriaChartProps {
    dados: DespesaPorCategoria[];
}

const COLORS = ['#CDFF00', '#B8E600', '#A3CC00', '#8FB300', '#7A9900', '#668000', '#526600'];

export function DespesasPorCategoriaChart({ dados }: DespesasPorCategoriaChartProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
        }).format(value);
    };

    return (
        <div className="w-full h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={dados}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ categoria, percent }) =>
                            `${categoria}: ${(percent * 100).toFixed(1)}%`
                        }
                        outerRadius={120}
                        fill="#8884d8"
                        dataKey="valor"
                    >
                        {dados.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip
                        formatter={(value: number) => formatCurrency(value)}
                        contentStyle={{
                            backgroundColor: '#2a2a2a',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '8px',
                            color: '#fff',
                        }}
                    />
                    <Legend
                        wrapperStyle={{ color: '#fff' }}
                        formatter={(value) => <span style={{ color: '#fff' }}>{value}</span>}
                    />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}
