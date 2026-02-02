'use client';

import { ProposicaoAutor } from '@/types/deputado-detalhado';
import { FileText, ChevronRight, ExternalLink, Tag } from 'lucide-react';
import Link from 'next/link';

interface DeputyPropositionsProps {
    proposicoes: ProposicaoAutor[];
}

export function DeputyPropositions({ proposicoes }: DeputyPropositionsProps) {
    if (!proposicoes || proposicoes.length === 0) {
        return (
            <div className="text-center py-12 text-gray-500 glass-effect rounded-xl">
                <FileText className="h-10 w-10 mx-auto mb-2 opacity-20" />
                <p>Nenhuma proposição de autoria deste parlamentar encontrada.</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {proposicoes.map((prop) => (
                <div
                    key={prop.id}
                    className="glass-effect rounded-xl p-6 border border-white/5 hover:border-primary/20 transition-all group relative"
                >
                    <div className="flex items-start gap-5">
                        <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-dark transition-all">
                            <FileText className="h-6 w-6" />
                        </div>

                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="px-2 py-0.5 rounded bg-primary/20 text-primary text-[10px] font-black uppercase tracking-widest">
                                    {prop.siglaTipo} {prop.numero}/{prop.ano}
                                </span>
                                <span className="text-gray-500 text-xs font-mono">
                                    ID: {prop.id}
                                </span>
                            </div>

                            <h3 className="text-lg font-bold text-white mb-3 leading-snug group-hover:text-primary transition-colors pr-8">
                                {prop.ementa}
                            </h3>

                            <div className="flex items-center gap-4 text-sm text-gray-500">
                                <Link
                                    href={`/proposicao/${prop.id}`}
                                    className="flex items-center gap-1 text-primary hover:underline font-bold"
                                >
                                    Ver Detalhes e Tramitação
                                    <ChevronRight className="h-4 w-4" />
                                </Link>

                                <a
                                    href={prop.uri}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-1 hover:text-white transition-colors"
                                >
                                    <ExternalLink className="h-3 w-3" />
                                    Dados Abertos
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
