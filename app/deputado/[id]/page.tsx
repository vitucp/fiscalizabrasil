'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { ArrowLeft, Building2, MapPin, Mail, Phone, Globe, Calendar, GraduationCap, DollarSign, Activity, User, BookOpen, ExternalLink, AlertTriangle, Shield, TrendingUp } from 'lucide-react';
import { DeputadoDetalhado, Despesa, DespesaPorCategoria, DespesaPorMes, Ocupacao, OrgaoParticipacao, ProposicaoAutor, Evento, Frente } from '@/types/deputado-detalhado';
import { DespesasPorCategoriaChart } from '@/components/DespesasPorCategoriaChart';
import { DespesasPorMesChart } from '@/components/DespesasPorMesChart';
import { DespesasLista } from '@/components/DespesasLista';
import { DeputyOccupations } from '@/components/DeputyOccupations';
import { DeputyCommittees } from '@/components/DeputyCommittees';
import { DeputyPropositions } from '@/components/DeputyPropositions';
import { EfficiencyIndex } from '@/components/EfficiencyIndex';
import { TopProviders } from '@/components/TopProviders';
import { MonitorGastos } from '@/components/MonitorGastos';
import { cn } from '@/lib/utils';

type ActiveTab = 'overview' | 'finances' | 'activity' | 'bio';

export default function DeputadoPage() {
    const params = useParams();
    const router = useRouter();
    const id = params.id as string;

    const [deputado, setDeputado] = useState<DeputadoDetalhado | null>(null);
    const [despesas, setDespesas] = useState<Despesa[]>([]);
    const [ocupacoes, setOcupacoes] = useState<Ocupacao[]>([]);
    const [orgaos, setOrgaos] = useState<OrgaoParticipacao[]>([]);
    const [proposicoes, setProposicoes] = useState<ProposicaoAutor[]>([]);

    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
    const [anoSelecionado, setAnoSelecionado] = useState(new Date().getFullYear());

    useEffect(() => {
        async function fetchData() {
            setLoading(true);
            try {
                // Buscar todos os dados em paralelo
                const [resDeputado, resDespesas, resOcupacoes, resOrgaos, resProposicoes] = await Promise.all([
                    fetch(`/api/deputados/${id}`),
                    fetch(`/api/deputados/${id}/despesas?ano=${anoSelecionado}`),
                    fetch(`/api/deputados/${id}/ocupacoes`),
                    fetch(`/api/deputados/${id}/orgaos`),
                    fetch(`/api/deputados/${id}/proposicoes`)
                ]);

                const [dataDeputado, dataDespesas, dataOcupacoes, dataOrgaos, dataProposicoes] = await Promise.all([
                    resDeputado.json(),
                    resDespesas.json(),
                    resOcupacoes.json(),
                    resOrgaos.json(),
                    resProposicoes.json()
                ]);

                if (dataDeputado.success) setDeputado(dataDeputado.deputado);
                if (dataDespesas.success) setDespesas(dataDespesas.despesas);
                if (dataOcupacoes.success) setOcupacoes(dataOcupacoes.ocupacoes);
                if (dataOrgaos.success) setOrgaos(dataOrgaos.orgaos);
                if (dataProposicoes.success) setProposicoes(dataProposicoes.proposicoes);

            } catch (error) {
                console.error('Erro ao carregar dados:', error);
            } finally {
                setLoading(false);
            }
        }

        if (id) {
            fetchData();
        }
    }, [id, anoSelecionado]);

    // Processar dados para gráficos
    const despesasPorCategoria: DespesaPorCategoria[] = despesas.reduce((acc, despesa) => {
        const existing = acc.find(item => item.categoria === despesa.tipoDespesa);
        if (existing) {
            existing.valor += despesa.valorLiquido;
            existing.quantidade += 1;
        } else {
            acc.push({
                categoria: despesa.tipoDespesa,
                valor: despesa.valorLiquido,
                quantidade: 1,
            });
        }
        return acc;
    }, [] as DespesaPorCategoria[])
        .sort((a, b) => b.valor - a.valor)
        .slice(0, 7);

    const despesasPorMes: DespesaPorMes[] = Array.from({ length: 12 }, (_, i) => {
        const mes = i + 1;
        const despesasDoMes = despesas.filter(d => d.mes === mes);
        const total = despesasDoMes.reduce((sum, d) => sum + d.valorLiquido, 0);
        return {
            mes: new Date(2024, i).toLocaleDateString('pt-BR', { month: 'short' }).replace('.', ''),
            valor: total,
        };
    });

    const totalGasto = despesas.reduce((sum, d) => sum + d.valorLiquido, 0);

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
        }).format(value);
    };

    const tabs = [
        { id: 'overview', label: 'Início', icon: User },
        { id: 'finances', label: 'Finanças', icon: DollarSign },
        { id: 'activity', label: 'Atividade', icon: Activity },
        { id: 'bio', label: 'Biografia', icon: BookOpen },
    ];

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-dark">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-gray-400">Construindo perfil inteligente...</p>
                </div>
            </div>
        );
    }

    if (!deputado) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-dark">
                <div className="text-center">
                    <p className="text-gray-400 text-xl font-bold">Deputado não encontrado</p>
                    <button
                        onClick={() => router.push('/')}
                        className="mt-4 px-6 py-2 bg-primary text-dark rounded-lg hover:bg-primary-dark transition font-bold"
                    >
                        Voltar para busca
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-dark text-white">
            {/* Header */}
            <header className="border-b border-white/10 bg-dark-lighter/50 backdrop-blur-sm sticky top-0 z-20">
                <div className="container mx-auto px-4 py-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex flex-col md:flex-row items-center gap-6">
                            <button
                                onClick={() => router.push('/')}
                                className="p-3 rounded-full hover:bg-white/5 transition-colors absolute top-4 left-4"
                                aria-label="Voltar"
                            >
                                <ArrowLeft className="h-6 w-6 text-gray-400" />
                            </button>

                            <div className="relative w-32 h-32 rounded-full overflow-hidden ring-4 ring-primary/20 flex-shrink-0">
                                <Image
                                    src={deputado.ultimoStatus.urlFoto}
                                    alt={`Foto de ${deputado.ultimoStatus.nome}`}
                                    fill
                                    className="object-cover"
                                    sizes="128px"
                                    priority
                                    unoptimized
                                    onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(deputado.ultimoStatus.nome)}&background=CDFF00&color=1a1a1a&size=128`;
                                    }}
                                />
                            </div>

                            <div className="text-center md:text-left">
                                <div className="flex flex-wrap items-center gap-2 justify-center md:justify-start mb-2">
                                    <span className="px-3 py-1 rounded-full bg-primary text-dark text-xs font-black uppercase">
                                        {deputado.ultimoStatus.siglaPartido}
                                    </span>
                                    <span className="px-3 py-1 rounded-full bg-white/10 text-gray-300 text-xs font-bold uppercase">
                                        {deputado.ultimoStatus.siglaUf}
                                    </span>
                                </div>
                                <h1 className="text-3xl md:text-4xl font-black mb-1">
                                    {deputado.ultimoStatus.nome}
                                </h1>
                                <p className="text-gray-400 font-medium italic">{deputado.nomeCivil}</p>
                            </div>
                        </div>

                        {/* Quick Stats Header */}
                        <div className="hidden lg:flex gap-8">
                            <div className="text-right">
                                <p className="text-xs text-gray-500 uppercase font-bold mb-1">Gastos {anoSelecionado}</p>
                                <p className="text-xl font-black text-primary">{formatCurrency(totalGasto)}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs text-gray-500 uppercase font-bold mb-1">Proposições</p>
                                <p className="text-xl font-black">{proposicoes.length}</p>
                            </div>
                        </div>
                    </div>

                    {/* Tabs Navigation */}
                    <nav className="flex justify-center md:justify-start gap-1 mt-8 bg-black/20 p-1 rounded-xl w-fit">
                        {tabs.map((tab) => {
                            const Icon = tab.icon;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as ActiveTab)}
                                    className={cn(
                                        "flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-bold transition-all",
                                        activeTab === tab.id
                                            ? "bg-primary text-dark shadow-lg shadow-primary/20 scale-105"
                                            : "text-gray-400 hover:text-white hover:bg-white/5"
                                    )}
                                >
                                    <Icon className="h-4 w-4" />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </nav>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8 max-w-6xl">
                {/* Tab: Overview */}
                {activeTab === 'overview' && (
                    <div className="space-y-8 animate-in fade-in duration-500">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="glass-effect rounded-2xl p-6 border border-white/5">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="p-2 rounded bg-primary/10 text-primary">
                                        <Calendar className="h-5 w-5" />
                                    </div>
                                    <span className="text-gray-400 text-xs font-bold uppercase">Nascimento</span>
                                </div>
                                <p className="text-xl font-bold">{new Date(deputado.dataNascimento).toLocaleDateString('pt-BR')}</p>
                                <p className="text-sm text-gray-500">{deputado.municipioNascimento}/{deputado.ufNascimento}</p>
                            </div>

                            <div className="glass-effect rounded-2xl p-6 border border-white/5">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="p-2 rounded bg-primary/10 text-primary">
                                        <GraduationCap className="h-5 w-5" />
                                    </div>
                                    <span className="text-gray-400 text-xs font-bold uppercase">Escolaridade</span>
                                </div>
                                <p className="text-xl font-bold line-clamp-1" title={deputado.escolaridade}>
                                    {deputado.escolaridade}
                                </p>
                            </div>

                            <div className="glass-effect rounded-2xl p-6 border border-white/5">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="p-2 rounded bg-primary/10 text-primary">
                                        <Phone className="h-5 w-5" />
                                    </div>
                                    <span className="text-gray-400 text-xs font-bold uppercase">Gabinete</span>
                                </div>
                                <p className="text-xl font-bold truncate">{deputado.ultimoStatus.gabinete.telefone}</p>
                                <p className="text-sm text-gray-500">Sl {deputado.ultimoStatus.gabinete.sala}, Anexo {deputado.ultimoStatus.gabinete.predio}</p>
                            </div>

                            <div className="glass-effect rounded-2xl p-6 border border-white/5">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="p-2 rounded bg-primary/10 text-primary">
                                        <Building2 className="h-5 w-5" />
                                    </div>
                                    <span className="text-gray-400 text-xs font-bold uppercase">Mandato</span>
                                </div>
                                <p className="text-xl font-bold text-primary">{deputado.ultimoStatus.situacao}</p>
                                <p className="text-sm text-gray-500">{deputado.ultimoStatus.condicaoEleitoral}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <div className="glass-effect rounded-2xl p-8 border border-white/5 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-8 opacity-5">
                                        <DollarSign className="h-32 w-32" />
                                    </div>
                                    <h2 className="text-2xl font-black mb-6">Finanças em {anoSelecionado}</h2>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                        <div className="space-y-4">
                                            <p className="text-gray-400">Total acumulado gasto com cota parlamentar no exercício atual.</p>
                                            <p className="text-4xl font-black text-primary">{formatCurrency(totalGasto)}</p>
                                            <button
                                                onClick={() => setActiveTab('finances')}
                                                className="px-6 py-2 rounded-xl border border-white/10 hover:bg-white/5 transition-colors font-bold text-sm"
                                            >
                                                Ver detalhamento completo
                                            </button>
                                        </div>
                                        <div className="h-40">
                                            <DespesasPorMesChart dados={despesasPorMes} />
                                        </div>
                                    </div>
                                </div>

                                <div className="glass-effect rounded-2xl p-8 border border-white/5">
                                    <h2 className="text-2xl font-black mb-6">Contatos Oficiais</h2>
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 group">
                                            <Mail className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                                            <div>
                                                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">E-mail Parlamentar</p>
                                                <a href={`mailto:${deputado.ultimoStatus.email}`} className="text-lg font-medium hover:text-primary transition-colors">
                                                    {deputado.ultimoStatus.email}
                                                </a>
                                            </div>
                                        </div>
                                        {deputado.urlWebsite && (
                                            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 group">
                                                <Globe className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                                                <div>
                                                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Website Oficial</p>
                                                    <a href={deputado.urlWebsite} target="_blank" rel="noopener noreferrer" className="text-lg font-medium hover:text-primary transition-colors truncate block">
                                                        {deputado.urlWebsite}
                                                    </a>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="glass-effect rounded-2xl p-6 border border-white/5">
                                    <h3 className="text-sm font-black text-gray-500 uppercase tracking-widest mb-4">Mídias Sociais</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {deputado.redeSocial && deputado.redeSocial.length > 0 ? (
                                            deputado.redeSocial.map((url, i) => (
                                                <a
                                                    key={i}
                                                    href={url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-bold hover:bg-primary hover:text-dark transition-all"
                                                >
                                                    {url.split('//')[1].split('/')[0].replace('www.', '')}
                                                </a>
                                            ))
                                        ) : (
                                            <p className="text-sm text-gray-500">Nenhuma rede social oficial listada.</p>
                                        )}
                                    </div>
                                </div>

                                <div className="glass-effect rounded-2xl p-6 border border-white/5">
                                    <h3 className="text-sm font-black text-gray-500 uppercase tracking-widest mb-4">Comissões Ativas</h3>
                                    <div className="space-y-3">
                                        {orgaos.filter(o => !o.dataFim).slice(0, 3).map((orgao, i) => (
                                            <div key={i} className="flex flex-col">
                                                <span className="text-xs font-black text-primary">{orgao.siglaOrgao}</span>
                                                <span className="text-sm text-gray-300 line-clamp-1">{orgao.nomeOrgao}</span>
                                            </div>
                                        ))}
                                        <button
                                            onClick={() => setActiveTab('activity')}
                                            className="text-primary text-xs font-bold hover:underline mt-2"
                                        >
                                            Ver todas ({orgaos.length})
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Monitor de Gastos Suspeitos */}
                        <div className="mt-8">
                            <MonitorGastos despesas={despesas} />
                        </div>
                    </div>
                )}

                {/* Tab: Finances */}
                {activeTab === 'finances' && (
                    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                            <div>
                                <h2 className="text-3xl font-black mb-1">💰 Lupa Financeira</h2>
                                <p className="text-gray-400">Auditoria detalhada de gastos com Cota Parlamentar.</p>
                            </div>

                            <div className="flex items-center gap-4 mt-4 md:mt-0">
                                <select
                                    value={anoSelecionado}
                                    onChange={(e) => setAnoSelecionado(Number(e.target.value))}
                                    className="px-6 py-3 rounded-xl glass-effect border border-white/10 font-bold focus-ring outline-none"
                                >
                                    {[2026, 2025, 2024, 2023, 2022, 2021, 2020].map(ano => (
                                        <option key={ano} value={ano} className="bg-dark-card">{ano}</option>
                                    ))}
                                </select>
                                <div className="text-right p-4 rounded-2xl bg-primary/10 border border-primary/20">
                                    <p className="text-[10px] text-primary font-black uppercase tracking-widest">Total Anual</p>
                                    <p className="text-2xl font-black text-primary">{formatCurrency(totalGasto)}</p>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <EfficiencyIndex
                                totalGasto={totalGasto}
                                mesesComGasto={despesasPorMes.filter(m => m.valor > 0).length}
                            />
                            <div className="glass-effect rounded-2xl p-8 border border-white/5">
                                <TopProviders despesas={despesas} />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div className="glass-effect rounded-2xl p-8 border border-white/5">
                                <h3 className="text-lg font-black mb-6 flex items-center gap-2">
                                    <Activity className="h-5 w-5 text-primary" />
                                    Distribuição por Categoria
                                </h3>
                                <DespesasPorCategoriaChart dados={despesasPorCategoria} />
                            </div>

                            <div className="glass-effect rounded-2xl p-8 border border-white/5">
                                <h3 className="text-lg font-black mb-6 flex items-center gap-2">
                                    <Calendar className="h-5 w-5 text-primary" />
                                    Gastos Mensais
                                </h3>
                                <DespesasPorMesChart dados={despesasPorMes} />
                            </div>
                        </div>

                        <div className="glass-effect rounded-2xl p-8 border border-white/5">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-xl font-black">Extrato Detalhado</h3>
                                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                                    {despesas.length} Registros Encontrados
                                </span>
                            </div>
                            <DespesasLista despesas={despesas.slice(0, 50)} />
                            {despesas.length > 50 && (
                                <div className="mt-8 p-6 rounded-xl bg-white/5 border border-white/10 text-center">
                                    <p className="text-gray-400">Mostrando primeiras 50 despesas do ano de {anoSelecionado}.</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Tab: Activity */}
                {activeTab === 'activity' && (
                    <div className="space-y-12 animate-in slide-in-from-bottom-4 duration-500">
                        <section>
                            <div className="mb-6">
                                <h2 className="text-3xl font-black mb-1">🏛️ Atuação Legislativa</h2>
                                <p className="text-gray-400">Comissões, Órgãos e Participações em debates.</p>
                            </div>
                            <DeputyCommittees orgaos={orgaos} />
                        </section>

                        <section>
                            <div className="mb-6">
                                <h2 className="text-3xl font-black mb-1">📜 Proposições e Autorias</h2>
                                <p className="text-gray-400">Projetos de Lei (PL), Emendas e Requerimentos protocolados pelo deputado.</p>
                            </div>
                            <DeputyPropositions proposicoes={proposicoes} />
                        </section>
                    </div>
                )}

                {/* Tab: Bio */}
                {activeTab === 'bio' && (
                    <div className="space-y-12 animate-in slide-in-from-bottom-4 duration-500">
                        <section>
                            <div className="mb-6">
                                <h2 className="text-3xl font-black mb-1">💼 História Profissional</h2>
                                <p className="text-gray-400">Cargos e ocupações declaradas antes e durante o mandato.</p>
                            </div>
                            <DeputyOccupations ocupacoes={ocupacoes} />
                        </section>

                        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8">
                            <h3 className="text-xl font-black text-primary mb-4">Informações Biográficas</h3>
                            <div className="prose prose-invert max-w-none text-gray-400">
                                <p>Este deputado(a) possui formação declarada em <strong>{deputado.escolaridade}</strong> e é natural de <strong>{deputado.municipioNascimento} - {deputado.ufNascimento}</strong>.</p>
                                <p className="mt-4">
                                    O Fiscaliza Brasil utiliza dados extraídos diretamente do Portal de Dados Abertos da Câmara dos Deputados para garantir a máxima transparência.
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
