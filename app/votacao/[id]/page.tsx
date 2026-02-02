'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
    ArrowLeft,
    Calendar,
    FileText,
    CheckCircle2,
    XCircle,
    Info,
    Scale,
    ExternalLink,
    Users,
    Megaphone
} from 'lucide-react';
import { VotacaoDetalhada, Voto, Proposicao, Orientacao } from '@/types/votacao';
import { VotosLista } from '@/components/VotosLista';
import { OrientacoesLista } from '@/components/OrientacoesLista';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function VotacaoPage() {
    const params = useParams();
    const router = useRouter();
    const id = params.id as string;

    const [votacao, setVotacao] = useState<VotacaoDetalhada | null>(null);
    const [votos, setVotos] = useState<Voto[]>([]);
    const [orientacoes, setOrientacoes] = useState<Orientacao[]>([]);
    const [proposicao, setProposicao] = useState<Proposicao | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            setLoading(true);
            try {
                // Buscar detalhes da votação
                const resVotacao = await fetch(`/api/votacoes/${id}`);
                const dataVotacao = await resVotacao.json();

                if (dataVotacao.success) {
                    const v = dataVotacao.votacao;
                    setVotacao(v);

                    // Tentar encontrar o ID da proposição em diferentes campos
                    let propId = null;

                    if (v.uriProposicaoObjeto) {
                        propId = v.uriProposicaoObjeto.split('/').pop();
                    } else if (v.objetosPossiveis && v.objetosPossiveis.length > 0) {
                        propId = v.objetosPossiveis[0].uri.split('/').pop();
                    } else if (v.ultimaApresentacaoProposicao && v.ultimaApresentacaoProposicao.uri) {
                        propId = v.ultimaApresentacaoProposicao.uri.split('/').pop();
                    }

                    if (propId) {
                        const resProp = await fetch(`/api/proposicoes/${propId}`);
                        const dataProp = await resProp.json();
                        if (dataProp.success) {
                            setProposicao(dataProp.proposicao);
                        }
                    }
                }

                // Buscar votos
                const resVotos = await fetch(`/api/votacoes/${id}/votos`);
                const dataVotos = await resVotos.json();
                if (dataVotos.success) {
                    setVotos(dataVotos.votos);
                }

                // Buscar orientações
                const resOrientacoes = await fetch(`/api/votacoes/${id}/orientacoes`);
                const dataOrientacoes = await resOrientacoes.json();
                if (dataOrientacoes.success) {
                    setOrientacoes(dataOrientacoes.orientacoes);
                }
            } catch (error) {
                console.error('Erro ao carregar dados da votação:', error);
            } finally {
                setLoading(false);
            }
        }

        if (id) {
            fetchData();
        }
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-dark">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-gray-400">Carregando detalhes da votação...</p>
                </div>
            </div>
        );
    }

    if (!votacao) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-dark text-white">
                <div className="text-center">
                    <p>Votacão não encontrada.</p>
                    <button onClick={() => router.push('/')} className="mt-4 text-primary hover:underline">
                        Voltar para o início
                    </button>
                </div>
            </div>
        );
    }

    const placarSim = votos.filter(v => v.tipoVoto.toLowerCase().includes('sim')).length;
    const placarNao = votos.filter(v => v.tipoVoto.toLowerCase().includes('não') || v.tipoVoto.toLowerCase().includes('nao')).length;
    const placarAbstencao = votos.filter(v => v.tipoVoto.toLowerCase().includes('abstenção') || v.tipoVoto.toLowerCase().includes('abstencao')).length;
    const totalVotos = votos.length;

    return (
        <div className="min-h-screen bg-dark text-white">
            {/* Header */}
            <header className="border-b border-white/10 bg-dark-lighter/50 backdrop-blur-sm sticky top-0 z-10">
                <div className="container mx-auto px-4 py-6">
                    <button
                        onClick={() => router.push('/')}
                        className="flex items-center gap-2 text-gray-400 hover:text-primary transition-colors mb-4"
                    >
                        <ArrowLeft className="h-5 w-5" />
                        Voltar
                    </button>

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex-1">
                            <div className="flex items-center gap-2 text-primary mb-2">
                                <Calendar className="h-4 w-4" />
                                <span className="text-sm">
                                    {format(new Date(votacao.data), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                                </span>
                                <span className="text-gray-600">•</span>
                                <span className="text-sm uppercase tracking-wider font-bold">{votacao.siglaOrgao}</span>
                            </div>
                            <h1 className="text-2xl md:text-3xl font-bold leading-tight">
                                {votacao.descricao}
                            </h1>
                        </div>

                        <div className="flex-shrink-0 flex items-center gap-4">
                            <div className="text-right hidden sm:block">
                                <p className="text-xs text-gray-500 uppercase font-bold mb-1">Resultado</p>
                                <p className={`text-xl font-black ${votacao.aprovacao === 1 ? 'text-green-500' : votacao.aprovacao === 0 ? 'text-red-500' : 'text-yellow-500'
                                    }`}>
                                    {votacao.aprovacao === 1 ? 'APROVADO' : votacao.aprovacao === 0 ? 'REJEITADO' : 'SEM RESULTADO'}
                                </p>
                            </div>
                            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 border border-white/10">
                                {votacao.aprovacao === 1 ? (
                                    <CheckCircle2 className="h-8 w-8 text-green-500" />
                                ) : (
                                    <XCircle className="h-8 w-8 text-red-500" />
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Coluna Esquerda: Detalhes e Proposição */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Placar */}
                        <section className="glass-effect rounded-2xl p-8 border border-white/5">
                            <div className="flex items-center gap-3 mb-6">
                                <Users className="h-6 w-6 text-primary" />
                                <h2 className="text-xl font-bold">Resumo da Votação</h2>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                                <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-6 text-center">
                                    <p className="text-sm text-green-400 font-bold mb-1">SIM</p>
                                    <p className="text-4xl font-black text-green-500">{placarSim}</p>
                                </div>
                                <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-6 text-center">
                                    <p className="text-sm text-red-400 font-bold mb-1">NÃO</p>
                                    <p className="text-4xl font-black text-red-500">{placarNao}</p>
                                </div>
                                <div className="bg-gray-500/5 border border-white/10 rounded-xl p-6 text-center">
                                    <p className="text-sm text-gray-400 font-bold mb-1">ABSTENÇÕES</p>
                                    <p className="text-4xl font-black text-gray-100">{placarAbstencao}</p>
                                </div>
                            </div>

                            <div className="mt-8">
                                <div className="h-4 w-full bg-white/5 rounded-full overflow-hidden flex">
                                    {totalVotos > 0 ? (
                                        <>
                                            <div style={{ width: `${(placarSim / totalVotos) * 100}%` }} className="h-full bg-green-500" title="Sim" />
                                            <div style={{ width: `${(placarNao / totalVotos) * 100}%` }} className="h-full bg-red-500" title="Não" />
                                            <div style={{ width: `${(placarAbstencao / totalVotos) * 100}%` }} className="h-full bg-white/20" title="Abstenção" />
                                        </>
                                    ) : (
                                        <div className="w-full h-full bg-white/10 flex items-center justify-center text-[10px] text-gray-500">
                                            VOTAÇÃO SIMBÓLICA (SEM REGISTRO NOMINAL)
                                        </div>
                                    )}
                                </div>
                                <div className="flex justify-between mt-2 text-xs text-gray-500 font-medium">
                                    <span>Total de votos: {totalVotos}</span>
                                    <span>Maioria absoluta: 257</span>
                                </div>
                            </div>
                        </section>

                        {/* Orientações de Bancada */}
                        <section className="glass-effect rounded-2xl p-8 border border-white/5">
                            <div className="flex items-center gap-3 mb-6">
                                <Megaphone className="h-6 w-6 text-primary" />
                                <h2 className="text-xl font-bold">Orientações das Lideranças</h2>
                            </div>
                            <OrientacoesLista orientacoes={orientacoes} />
                        </section>

                        {/* O que é o projeto? */}
                        <section className="glass-effect rounded-2xl p-8 border border-white/5">
                            <div className="flex items-center gap-3 mb-6">
                                <FileText className="h-6 w-6 text-primary" />
                                <h2 className="text-xl font-bold">Sobre o Projeto de Lei</h2>
                            </div>

                            {proposicao ? (
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-primary font-bold uppercase tracking-widest text-xs mb-2">Ementa / Resumo</h3>
                                        <p className="text-gray-200 leading-relaxed text-lg">
                                            {proposicao.ementa}
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div className="space-y-1">
                                            <p className="text-xs text-gray-500 font-bold uppercase">Tipo de Proposição</p>
                                            <p className="font-semibold">{proposicao.siglaTipo} {proposicao.numero}/{proposicao.ano}</p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-xs text-gray-500 font-bold uppercase">Situação Atual</p>
                                            <p className="font-semibold text-primary">{proposicao.statusProposicao.descricaoSituacao}</p>
                                        </div>
                                    </div>

                                    {proposicao.urlInteiroTeor && (
                                        <div className="flex flex-wrap gap-4">
                                            <a
                                                href={proposicao.urlInteiroTeor}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 text-white rounded-xl font-bold hover:bg-white/10 transition-all font-bold"
                                            >
                                                <ExternalLink className="h-4 w-4" />
                                                Texto Integral (PDF)
                                            </a>
                                            <Link
                                                href={`/proposicao/${proposicao.id}`}
                                                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-dark rounded-xl font-black text-sm hover:scale-105 transition-all shadow-lg shadow-primary/20"
                                            >
                                                <Scale className="h-4 w-4" />
                                                VER O CAMINHO DESTA LEI
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="flex items-center gap-4 text-gray-500 bg-white/5 p-6 rounded-xl">
                                    <Info className="h-6 w-6" />
                                    <p>Informações detalhadas deste projeto de lei ainda não estão disponíveis ou esta votação não possui um objeto direto.</p>
                                </div>
                            )}
                        </section>

                        {/* Lista de Votos */}
                        <section className="glass-effect rounded-2xl p-8 border border-white/5">
                            <div className="flex items-center gap-3 mb-6">
                                <Scale className="h-6 w-6 text-primary" />
                                <h2 className="text-xl font-bold">Votos dos Deputados</h2>
                            </div>
                            <VotosLista votos={votos} />
                        </section>
                    </div>

                    {/* Coluna Direita: Sidebar Meta-info */}
                    <div className="space-y-6">
                        <div className="glass-effect rounded-2xl p-6 border border-white/5">
                            <h3 className="text-sm font-bold text-gray-500 uppercase mb-4">Metadados</h3>
                            <div className="space-y-4">
                                <div>
                                    <p className="text-xs text-gray-500 mb-1">Órgão Deliberativo</p>
                                    <p className="text-sm font-semibold">{votacao.siglaOrgao}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 mb-1">Data do Sistema</p>
                                    <p className="text-sm font-semibold">
                                        {format(new Date(votacao.dataHoraRegistro), "dd/MM/yyyy HH:mm")}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 mb-1">ID da Votação</p>
                                    <p className="text-sm font-mono text-gray-400">{votacao.id}</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-primary/10 to-primary/0 border border-primary/20 rounded-2xl p-6">
                            <h3 className="font-bold text-primary mb-2">Fiscaliza Brasil</h3>
                            <p className="text-sm text-gray-400 leading-relaxed">
                                Este portal busca aproximar o cidadão das decisões tomadas no Congresso Nacional, traduzindo dados brutos da API de Dados Abertos em informações claras e acessíveis.
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
