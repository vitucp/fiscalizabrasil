'use client';

import { useState, useEffect } from 'react';
import { Search, FileText, Calendar, Filter, ChevronRight, Scale } from 'lucide-react';
import { ProposicaoDetalhada } from '@/types/proposicao';
import Link from 'next/link';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { TrendingTopics } from '@/components/TrendingTopics';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function ProposicoesContent() {
    const searchParams = useSearchParams();
    const initialQuery = searchParams.get('q') || '';

    const [searchTerm, setSearchTerm] = useState(initialQuery);
    const [proposicoes, setProposicoes] = useState<ProposicaoDetalhada[]>([]);
    const [loading, setLoading] = useState(true);
    const [ano, setAno] = useState('2025');

    useEffect(() => {
        fetchProposicoes(initialQuery);
    }, [initialQuery, ano]);

    async function fetchProposicoes(query = '') {
        setLoading(true);
        try {
            const res = await fetch(`/api/proposicoes?q=${query}&ano=${ano}`);
            const data = await res.json();
            if (data.success) {
                setProposicoes(data.proposicoes);
            }
        } catch (error) {
            console.error('Erro ao buscar proposições:', error);
        } finally {
            setLoading(false);
        }
    }

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        fetchProposicoes(searchTerm);
    };

    return (
        <div className="min-h-screen bg-dark text-white">
            <header className="border-b border-white/10 bg-dark-lighter/50 backdrop-blur-md sticky top-0 z-20">
                <div className="container mx-auto px-4 py-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="p-2 rounded-lg bg-primary group-hover:scale-110 transition-transform">
                                <Scale className="h-6 w-6 text-dark" />
                            </div>
                            <span className="text-2xl font-black tracking-tighter">FISCALIZA<span className="text-primary text-3xl">.</span>BRASIL</span>
                        </Link>

                        <form onSubmit={handleSearch} className="flex-1 max-w-2xl relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 h-5 w-5" />
                            <input
                                type="text"
                                placeholder="Buscar leis por palavra-chave (Ex: Saúde, Imposto)..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                            />
                        </form>

                        <select
                            value={ano}
                            onChange={(e) => setAno(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-primary focus-ring"
                        >
                            {[2025, 2024, 2023, 2022, 2021].map(y => (
                                <option key={y} value={y} className="bg-dark-card">{y}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-12 max-w-7xl">
                <div className="mb-10 text-center md:text-left">
                    <h1 className="text-4xl md:text-5xl font-black mb-4">Explorador de <span className="text-primary underline decoration-primary/30">Projetos de Lei</span></h1>
                    <p className="text-gray-400 text-lg max-w-2xl">Descubra o que está sendo debatido na Câmara dos Deputados em tempo real.</p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Lista Principal */}
                    <div className="flex-1 order-2 lg:order-1">
                        {loading ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="animate-pulse bg-white/5 rounded-3xl h-64" />
                                ))}
                            </div>
                        ) : proposicoes.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {proposicoes.map((prop) => (
                                    <Link key={prop.id} href={`/proposicao/${prop.id}`}>
                                        <div className="glass-effect rounded-3xl p-8 border border-white/5 hover:border-primary/40 transition-all group h-full flex flex-col hover-lift relative overflow-hidden">
                                            {prop.statusProposicao?.regime?.toLowerCase().includes('urgência') && (
                                                <div className="absolute top-0 right-0 py-1 px-4 bg-red-500 text-white text-[9px] font-black uppercase tracking-widest rounded-bl-xl z-10 animate-pulse">
                                                    URGÊNCIA
                                                </div>
                                            )}
                                            {prop.statusProposicao?.regime?.toLowerCase().includes('prioridade') && !prop.statusProposicao?.regime?.toLowerCase().includes('urgência') && (
                                                <div className="absolute top-0 right-0 py-1 px-4 bg-orange-500 text-white text-[9px] font-black uppercase tracking-widest rounded-bl-xl z-10">
                                                    PRIORIDADE
                                                </div>
                                            )}

                                            <div className="flex items-center gap-3 mb-4">
                                                <div className="p-3 rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-dark transition-all">
                                                    <FileText className="h-6 w-6" />
                                                </div>
                                                <div>
                                                    <span className="text-xs font-black text-primary uppercase tracking-widest block">
                                                        {prop.siglaTipo} {prop.numero}/{prop.ano}
                                                    </span>
                                                    <span className="text-gray-500 text-[10px] font-bold">Protocolado em {format(new Date(prop.dataApresentacao), "dd 'de' MMM, yyyy", { locale: ptBR })}</span>
                                                </div>
                                            </div>

                                            <h2 className="text-lg font-bold text-white mb-6 group-hover:text-primary transition-colors line-clamp-3 leading-tight flex-1">
                                                {prop.ementa}
                                            </h2>

                                            <div className="pt-6 border-t border-white/5 flex items-center justify-between mt-auto">
                                                <div className="flex items-center gap-2 text-[10px] font-bold text-gray-500">
                                                    <Calendar className="h-4 w-4" />
                                                    <span className="truncate max-w-[150px]">{prop.statusProposicao?.descricaoTramitacao || 'Ver detalhes'}</span>
                                                </div>
                                                <div className="p-2 rounded-full bg-white/5 group-hover:bg-primary group-hover:text-dark transition-all">
                                                    <ChevronRight className="h-4 w-4" />
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
                                <FileText className="h-16 w-16 mx-auto mb-4 text-gray-700" />
                                <h3 className="text-xl font-bold mb-2">Nenhum projeto encontrado</h3>
                                <p className="text-gray-500">Tente buscar por termos mais genéricos ou mudar o ano.</p>
                            </div>
                        )}
                    </div>

                    {/* Sidebar: Trending Topics */}
                    <aside className="lg:w-80 flex-shrink-0 order-1 lg:order-2">
                        <TrendingTopics />
                    </aside>
                </div>
            </main>
        </div>
    );
}

export default function ProposicoesExplorer() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-dark flex items-center justify-center">
                <div className="animate-pulse text-primary font-bold">Carregando explorador...</div>
            </div>
        }>
            <ProposicoesContent />
        </Suspense>
    );
}

