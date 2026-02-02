'use client';

import { Orientacao } from '@/types/votacao';
import { ThumbsUp, ThumbsDown, MinusCircle, AlertCircle } from 'lucide-react';

interface OrientacoesListaProps {
    orientacoes: Orientacao[];
}

export function OrientacoesLista({ orientacoes }: OrientacoesListaProps) {
    if (!orientacoes || orientacoes.length === 0) {
        return (
            <div className="text-center py-8 text-gray-500">
                <p>Nenhuma orientação de bancada registrada para esta votação.</p>
            </div>
        );
    }

    // Agrupar por tipo de orientação
    const sim = orientacoes.filter(o => o.orientacaoVoto.toLowerCase().trim() === 'sim');
    const nao = orientacoes.filter(o => o.orientacaoVoto.toLowerCase().trim() === 'não' || o.orientacaoVoto.toLowerCase().trim() === 'nao');
    const obstrucao = orientacoes.filter(o => o.orientacaoVoto.toLowerCase().includes('obstrução') || o.orientacaoVoto.toLowerCase().includes('obstrucao'));
    const liberado = orientacoes.filter(o => o.orientacaoVoto.toLowerCase().includes('liberado'));

    // Outros casos (raros, mas podem existir)
    const outros = orientacoes.filter(o => {
        const voto = o.orientacaoVoto.toLowerCase().trim();
        return voto !== 'sim' &&
            voto !== 'não' &&
            voto !== 'nao' &&
            !voto.includes('obstrução') &&
            !voto.includes('obstrucao') &&
            !voto.includes('liberado');
    });

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Orientação SIM */}
            {sim.length > 0 && (
                <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4 text-green-400">
                        <ThumbsUp className="h-5 w-5" />
                        <h3 className="font-bold uppercase tracking-wider text-sm">Orientaram SIM</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {sim.map((o, idx) => (
                            <span key={idx} className="px-3 py-1 bg-green-500/10 text-green-400 rounded-lg text-xs font-bold border border-green-500/20">
                                {o.siglaPartidoBloco}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Orientação NÃO */}
            {nao.length > 0 && (
                <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4 text-red-400">
                        <ThumbsDown className="h-5 w-5" />
                        <h3 className="font-bold uppercase tracking-wider text-sm">Orientaram NÃO</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {nao.map((o, idx) => (
                            <span key={idx} className="px-3 py-1 bg-red-500/10 text-red-400 rounded-lg text-xs font-bold border border-red-500/20">
                                {o.siglaPartidoBloco}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Orientação OBSTRUÇÃO */}
            {obstrucao.length > 0 && (
                <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4 text-yellow-500">
                        <AlertCircle className="h-5 w-5" />
                        <h3 className="font-bold uppercase tracking-wider text-sm">Em Obstrução</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {obstrucao.map((o, idx) => (
                            <span key={idx} className="px-3 py-1 bg-yellow-500/10 text-yellow-500 rounded-lg text-xs font-bold border border-yellow-500/20">
                                {o.siglaPartidoBloco}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Orientação LIBERADO */}
            {liberado.length > 0 && (
                <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4 text-blue-400">
                        <MinusCircle className="h-5 w-5" />
                        <h3 className="font-bold uppercase tracking-wider text-sm">Bancada Liberada</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {liberado.map((o, idx) => (
                            <span key={idx} className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-lg text-xs font-bold border border-blue-500/20">
                                {o.siglaPartidoBloco}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Outros */}
            {outros.length > 0 && (
                <div className="bg-gray-500/5 border border-gray-500/20 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4 text-gray-400">
                        <MinusCircle className="h-5 w-5" />
                        <h3 className="font-bold uppercase tracking-wider text-sm">Outras Orientações</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {outros.map((o, idx) => (
                            <span key={idx} className="px-3 py-1 bg-gray-500/10 text-gray-400 rounded-lg text-xs font-bold border border-gray-500/20" title={o.orientacaoVoto}>
                                {o.siglaPartidoBloco}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
