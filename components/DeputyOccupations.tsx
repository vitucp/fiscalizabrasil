'use client';

import { Ocupacao } from '@/types/deputado-detalhado';
import { Briefcase, Calendar } from 'lucide-react';

interface DeputyOccupationsProps {
    ocupacoes: Ocupacao[];
}

export function DeputyOccupations({ ocupacoes }: DeputyOccupationsProps) {
    if (!ocupacoes || ocupacoes.length === 0) {
        return (
            <div className="text-center py-12 text-gray-500 glass-effect rounded-xl">
                <Briefcase className="h-10 w-10 mx-auto mb-2 opacity-20" />
                <p>Nenhuma ocupação profissional registrada.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ocupacoes.map((ocupacao, index) => (
                <div key={index} className="glass-effect rounded-xl p-6 border border-white/5 hover-lift">
                    <div className="flex items-start gap-4">
                        <div className="p-3 rounded-lg bg-primary/10 text-primary">
                            <Briefcase className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-white text-lg">{ocupacao.titulo}</h3>
                            <p className="text-gray-400">{ocupacao.entidade}</p>

                            <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                                <div className="flex items-center gap-1">
                                    <Calendar className="h-4 w-4" />
                                    <span>
                                        {ocupacao.anoInicio} — {ocupacao.anoFim || 'Presente'}
                                    </span>
                                </div>
                                {ocupacao.entidadeUF && (
                                    <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 uppercase font-bold text-[10px]">
                                        {ocupacao.entidadeUF}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
