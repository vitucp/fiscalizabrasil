'use client';

import { OrgaoParticipacao } from '@/types/deputado-detalhado';
import { Users, Shield, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface DeputyCommitteesProps {
    orgaos: OrgaoParticipacao[];
}

export function DeputyCommittees({ orgaos }: DeputyCommitteesProps) {
    if (!orgaos || orgaos.length === 0) {
        return (
            <div className="text-center py-12 text-gray-500 glass-effect rounded-xl">
                <Users className="h-10 w-10 mx-auto mb-2 opacity-20" />
                <p>Nenhuma participação em comissões ou órgãos registrada no momento.</p>
            </div>
        );
    }

    // Filtrar apenas os ativos (sem dataFim) ou ordenar por dataInicio desc
    const sortedOrgaos = [...orgaos].sort((a, b) =>
        new Date(b.dataInicio).getTime() - new Date(a.dataInicio).getTime()
    );

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sortedOrgaos.map((orgao, index) => (
                    <div key={`${orgao.idOrgao}-${index}`} className="glass-effect rounded-xl p-5 border border-white/5 hover:border-primary/30 transition-all group">
                        <div className="flex items-start gap-4">
                            <div className={`p-3 rounded-lg ${!orgao.dataFim ? 'bg-primary/20 text-primary' : 'bg-white/5 text-gray-500'}`}>
                                <Shield className="h-6 w-6" />
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-1">
                                    <span className="text-xs font-bold text-primary uppercase tracking-widest">
                                        {orgao.siglaOrgao}
                                    </span>
                                    {!orgao.dataFim && (
                                        <span className="px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 text-[10px] font-bold uppercase animate-pulse">
                                            Ativo
                                        </span>
                                    )}
                                </div>

                                <h3 className="font-bold text-white mb-2 group-hover:text-primary transition-colors line-clamp-2">
                                    {orgao.nomeOrgao}
                                </h3>

                                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                                    <div className="text-gray-300 font-medium">
                                        {orgao.titulo}
                                    </div>
                                    <div className="flex items-center gap-1 text-gray-500">
                                        <Calendar className="h-4 w-4" />
                                        <span>
                                            {format(new Date(orgao.dataInicio), "MMM yyyy", { locale: ptBR })}
                                            {orgao.dataFim && ` — ${format(new Date(orgao.dataFim), "MMM yyyy", { locale: ptBR })}`}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
