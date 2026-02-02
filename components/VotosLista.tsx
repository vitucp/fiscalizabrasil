'use client';

import { Voto } from '@/types/votacao';
import Image from 'next/image';
import { Search, User } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface VotosListaProps {
    votos: Voto[];
}

export function VotosLista({ votos }: VotosListaProps) {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredVotos = votos.filter(voto =>
        voto.deputado.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
        voto.deputado.siglaPartido.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getVotoColor = (tipo: string) => {
        const t = tipo.toLowerCase();
        if (t.includes('sim')) return 'text-green-400 bg-green-400/10 border-green-400/20';
        if (t.includes('não') || t.includes('nao')) return 'text-red-400 bg-red-400/10 border-red-400/20';
        if (t.includes('abstenção') || t.includes('abstencao')) return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
        return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
    };

    return (
        <div className="space-y-6">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                <input
                    type="text"
                    placeholder="Pesquisar por deputado ou partido..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-dark-card border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredVotos.map((voto, index) => (
                    <div
                        key={`${voto.deputado.id}-${index}`}
                        className="glass-effect rounded-lg p-3 flex items-center gap-4 hover:border-primary/30 transition-all"
                    >
                        <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0 bg-dark-lighter">
                            <Image
                                src={voto.deputado.urlFoto}
                                alt={voto.deputado.nome}
                                fill
                                className="object-cover"
                                sizes="48px"
                            />
                        </div>

                        <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-sm text-white truncate">
                                {voto.deputado.nome}
                            </h4>
                            <div className="flex items-center gap-2 text-xs text-gray-400">
                                <span>{voto.deputado.siglaPartido}</span>
                                <span>•</span>
                                <span>{voto.deputado.siglaUf}</span>
                            </div>
                        </div>

                        <div className={cn(
                            "px-3 py-1 rounded-full text-[10px] font-bold uppercase border",
                            getVotoColor(voto.tipoVoto)
                        )}>
                            {voto.tipoVoto}
                        </div>
                    </div>
                ))}
            </div>

            {filteredVotos.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                    <User className="h-10 w-10 mx-auto mb-2 opacity-20" />
                    <p>Nenhum voto encontrado para esta busca.</p>
                </div>
            )}
        </div>
    );
}
