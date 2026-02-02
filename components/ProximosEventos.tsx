'use client';

import { useEffect, useState } from 'react';
import { Calendar, MapPin, Clock, Tag } from 'lucide-react';
import { Evento } from '@/types/evento';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export function ProximosEventos() {
    const [eventos, setEventos] = useState<Evento[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchEventos() {
            try {
                const res = await fetch('/api/eventos');
                const data = await res.json();
                if (data.success) {
                    setEventos(data.eventos);
                }
            } catch (error) {
                console.error('Erro ao carregar eventos:', error);
            } finally {
                setLoading(false);
            }
        }

        fetchEventos();
    }, []);

    if (loading) {
        return (
            <div className="glass-effect rounded-xl p-6">
                <div className="flex items-center gap-3 mb-6">
                    <Calendar className="h-6 w-6 text-primary" />
                    <h2 className="text-2xl font-bold">Lances da Semana</h2>
                </div>
                <div className="space-y-4">
                    {[1, 2].map((i) => (
                        <div key={i} className="animate-pulse bg-dark-card rounded-lg p-6 h-32" />
                    ))}
                </div>
            </div>
        );
    }

    if (eventos.length === 0) {
        return null; // Don't show if empty
    }

    return (
        <div className="glass-effect rounded-xl p-6">
            <div className="flex items-center gap-3 mb-6">
                <Calendar className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">Agenda da Câmara</h2>
            </div>

            <div className="space-y-4">
                {eventos.map((evento) => (
                    <div
                        key={evento.id}
                        className="bg-dark-card rounded-xl p-5 border border-white/5 hover:border-primary/20 transition-all group"
                    >
                        <div className="flex flex-col gap-3">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
                                    <Tag className="h-3 w-3" />
                                    {evento.descricaoTipo}
                                </div>
                                <div className="text-xs text-gray-500 font-medium">
                                    ID: {evento.id}
                                </div>
                            </div>

                            <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors line-clamp-2">
                                {evento.descricao}
                            </h3>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-400">
                                <div className="flex items-center gap-2">
                                    <Clock className="h-4 w-4 text-gray-500" />
                                    <span>
                                        {format(new Date(evento.dataHoraInicio), "dd/MM 'às' HH:mm", { locale: ptBR })}
                                    </span>
                                </div>
                                {evento.localCamara?.nome && (
                                    <div className="flex items-center gap-2">
                                        <MapPin className="h-4 w-4 text-gray-500" />
                                        <span className="truncate">{evento.localCamara.nome}</span>
                                    </div>
                                )}
                            </div>

                            {evento.orgaos && evento.orgaos.length > 0 && (
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {evento.orgaos.map(orgao => (
                                        <span key={orgao.id} className="px-2 py-0.5 bg-white/5 border border-white/10 rounded text-[10px] text-gray-300 font-bold">
                                            {orgao.sigla}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
