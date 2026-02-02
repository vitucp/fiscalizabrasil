'use client';

import { Despesa } from '@/types/deputado-detalhado';
import { FileText, Calendar, DollarSign, User } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface DespesasListaProps {
    despesas: Despesa[];
}

export function DespesasLista({ despesas }: DespesasListaProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
        }).format(value);
    };

    const formatDate = (dateString: string) => {
        try {
            return format(new Date(dateString), 'dd/MM/yyyy', { locale: ptBR });
        } catch {
            return dateString;
        }
    };

    if (despesas.length === 0) {
        return (
            <div className="text-center py-12 text-gray-400">
                <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Nenhuma despesa encontrada para o período selecionado.</p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {despesas.map((despesa, index) => (
                <div
                    key={`${despesa.codDocumento}-${index}`}
                    className="glass-effect rounded-lg p-4 hover:bg-dark-card/80 transition-all"
                >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                        <div className="flex-1">
                            <div className="flex items-start gap-2 mb-2">
                                <FileText className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                                <div>
                                    <h4 className="font-medium text-white">{despesa.tipoDespesa}</h4>
                                    <p className="text-sm text-gray-400">{despesa.tipoDocumento}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                                <div className="flex items-center gap-2 text-gray-300">
                                    <User className="h-3 w-3" />
                                    <span className="truncate">{despesa.nomeFornecedor}</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-300">
                                    <Calendar className="h-3 w-3" />
                                    <span>{formatDate(despesa.dataDocumento)}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between md:justify-end gap-4">
                            <div className="text-right">
                                <div className="flex items-center gap-1 text-primary font-semibold">
                                    <DollarSign className="h-4 w-4" />
                                    {formatCurrency(despesa.valorLiquido)}
                                </div>
                                {despesa.valorGlosa > 0 && (
                                    <div className="text-xs text-red-400">
                                        Glosa: {formatCurrency(despesa.valorGlosa)}
                                    </div>
                                )}
                            </div>

                            {despesa.urlDocumento && (
                                <a
                                    href={despesa.urlDocumento}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-3 py-1 text-xs bg-primary text-dark rounded-md hover:bg-primary-dark transition-colors"
                                >
                                    Ver nota
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
