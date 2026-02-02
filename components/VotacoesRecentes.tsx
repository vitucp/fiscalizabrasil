'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Vote, CheckCircle2, XCircle, Calendar, TrendingUp } from 'lucide-react';
import { Votacao } from '@/types/votacao';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export function VotacoesRecentes() {
    const [votacoes, setVotacoes] = useState<Votacao[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchVotacoes() {
            try {
                const res = await fetch('/api/votacoes');
                const data = await res.json();
                if (data.success) {
                    setVotacoes(data.votacoes.slice(0, 6)); // Primeiras 6 votações
                }
            } catch (error) {
                console.error('Erro ao carregar votações:', error);
            } finally {
                setLoading(false);
            }
        }

        fetchVotacoes();
    }, []);

    if (loading) {
        return (
            <div className="glass-effect rounded-xl p-6">
                <div className="flex items-center gap-3 mb-6">
                    <Vote className="h-6 w-6 text-primary" />
                    <h2 className="text-2xl font-bold">Votações Recentes</h2>
                </div>
                <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="animate-pulse bg-dark-card rounded-lg p-4 h-24" />
                    ))}
                </div>
            </div>
        );
    }

    if (votacoes.length === 0) {
        return (
            <div className="glass-effect rounded-xl p-6">
                <div className="flex items-center gap-3 mb-6">
                    <Vote className="h-6 w-6 text-primary" />
                    <h2 className="text-2xl font-bold">Votações Recentes</h2>
                </div>
                <p className="text-gray-400 text-center py-8">
                    Nenhuma votação recente encontrada
                </p>
            </div>
        );
    }

    return (
        <div className="glass-effect rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <Vote className="h-6 w-6 text-primary" />
                    <h2 className="text-2xl font-bold">Votações Recentes</h2>
                </div>
                <TrendingUp className="h-5 w-5 text-gray-400" />
            </div>

            <div className="space-y-3">
                {votacoes.map((votacao) => (
                    <Link key={votacao.id} href={`/votacao/${votacao.id}`}>
                        <div className="bg-dark-card hover:bg-dark-card/80 rounded-lg p-4 transition-all hover-lift cursor-pointer border border-white/5">
                            <div className="flex items-start gap-4">
                                {/* Indicador de aprovação */}
                                <div className="flex-shrink-0 mt-1">
                                    {votacao.aprovacao === 1 ? (
                                        <CheckCircle2 className="h-6 w-6 text-green-500" />
                                    ) : votacao.aprovacao === 0 ? (
                                        <XCircle className="h-6 w-6 text-red-500" />
                                    ) : (
                                        <Vote className="h-6 w-6 text-yellow-500" />
                                    )}
                                </div>

                                {/* Conteúdo */}
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-semibold text-white mb-1 line-clamp-2">
                                        {votacao.descricao || 'Votação sem descrição'}
                                    </h3>

                                    <div className="flex flex-wrap items-center gap-3 text-sm text-gray-400">
                                        <div className="flex items-center gap-1">
                                            <Calendar className="h-3 w-3" />
                                            <span>
                                                {format(new Date(votacao.data), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                                            </span>
                                        </div>

                                        {votacao.siglaOrgao && (
                                            <span className="px-2 py-0.5 rounded bg-primary/20 text-primary text-xs font-medium">
                                                {votacao.siglaOrgao}
                                            </span>
                                        )}

                                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${votacao.aprovacao === 1
                                                ? 'bg-green-500/20 text-green-400'
                                                : votacao.aprovacao === 0
                                                    ? 'bg-red-500/20 text-red-400'
                                                    : 'bg-yellow-500/20 text-yellow-400'
                                            }`}>
                                            {votacao.aprovacao === 1 ? 'Aprovado' : votacao.aprovacao === 0 ? 'Rejeitado' : 'Sem resultado'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            <div className="mt-6 text-center">
                <p className="text-sm text-gray-400">
                    Dados oficiais da Câmara dos Deputados • Últimas 30 dias
                </p>
            </div>
        </div>
    );
}
