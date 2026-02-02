'use client';

import { useState } from 'react';
import { SearchBar } from '@/components/SearchBar';
import { FilterPanel } from '@/components/FilterPanel';
import { DeputadoGrid } from '@/components/DeputadoGrid';
import { useDeputados } from '@/hooks/useDeputados';
import { VotacoesRecentes } from '@/components/VotacoesRecentes';
import { Scale } from 'lucide-react';

export default function HomePage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [partido, setPartido] = useState('');
    const [uf, setUf] = useState('');

    const { deputados, isLoading, error } = useDeputados(searchTerm, partido, uf);

    const handleClearFilters = () => {
        setPartido('');
        setUf('');
    };

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <header className="border-b border-white/10 bg-dark-lighter/50 backdrop-blur-sm">
                <div className="container mx-auto px-4 py-12">
                    <div className="text-center mb-8">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <Scale className="h-10 w-10 text-primary" />
                            <h1 className="text-4xl md:text-5xl font-bold">
                                Fiscaliza<span className="text-primary">Brasil</span>
                            </h1>
                        </div>
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                            Transparência Parlamentar • Dados Oficiais da Câmara dos Deputados
                        </p>
                    </div>

                    {/* Search Bar */}
                    <SearchBar
                        value={searchTerm}
                        onChange={setSearchTerm}
                        placeholder="Buscar deputado por nome..."
                    />
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8">
                {error && (
                    <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400">
                        {error}
                    </div>
                )}

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar - Filters */}
                    <aside className="lg:w-64 flex-shrink-0">
                        <div className="glass-effect rounded-xl p-6 sticky top-4">
                            <FilterPanel
                                partido={partido}
                                uf={uf}
                                onPartidoChange={setPartido}
                                onUfChange={setUf}
                                onClear={handleClearFilters}
                            />
                        </div>
                    </aside>

                    {/* Grid de Deputados e Votações */}
                    <div className="flex-1 space-y-8">
                        {/* Seção de Votações Recentes */}
                        {!searchTerm && !partido && !uf && <VotacoesRecentes />}

                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold flex items-center gap-2">
                                <Scale className="h-6 w-6 text-primary" />
                                Câmara dos Deputados
                            </h2>
                            <DeputadoGrid deputados={deputados} isLoading={isLoading} />
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="border-t border-white/10 mt-16">
                <div className="container mx-auto px-4 py-8">
                    <div className="text-center text-sm text-gray-400">
                        <p className="mb-2">
                            Dados fornecidos pela{' '}
                            <a
                                href="https://dadosabertos.camara.leg.br"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary hover:underline"
                            >
                                API de Dados Abertos da Câmara dos Deputados
                            </a>
                        </p>
                        <p>
                            FiscalizaBrasil © 2026 • Transparência e Cidadania
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
