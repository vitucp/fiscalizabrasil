'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { DespesaPorMes } from '@/types/deputado-detalhado';

interface DespesasPorMesChartProps {
    dados: DespesaPorMes[];
}

export function DespesasPorMesChart({ dados }: DespesasPorMesChartProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(value);
    };

    return (
        <div className="w-full h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dados}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis
                        dataKey="mes"
                        stroke="#fff"
                        style={{ fontSize: '12px' }}
                    />
                    <YAxis
                        stroke="#fff"
                        tickFormatter={formatCurrency}
                        style={{ fontSize: '12px' }}
                    />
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
                        formatter={() => <span style={{ color: '#fff' }}>Valor Gasto</span>}
                    />
                    <Bar dataKey="valor" fill="#CDFF00" radius={[8, 8, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
