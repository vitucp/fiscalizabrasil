'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, FileText, Users, Calendar, Clock, ExternalLink, Scale, CheckCircle2, AlertCircle, Activity, Building2, Vote } from 'lucide-react';
import { ProposicaoDetalhada, Autor, Tramitacao, VotacaoResumo, Tema } from '@/types/proposicao';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import Link from 'next/link';
import Image from 'next/image';

export default function ProposicaoPage() {
    const params = useParams();
    const router = useRouter();
    const id = params.id as string;

    const [proposicao, setProposicao] = useState<ProposicaoDetalhada | null>(null);
    const [autores, setAutores] = useState<Autor[]>([]);
    const [tramitacoes, setTramitacoes] = useState<Tramitacao[]>([]);
    const [votacoes, setVotacoes] = useState<VotacaoResumo[]>([]);
    const [temas, setTemas] = useState<Tema[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            setLoading(true);
            try {
                const [resProp, resAutores, resTramitacoes, resVotacoes, resTemas] = await Promise.all([
                    fetch(`/api/proposicoes/${id}`),
                    fetch(`/api/proposicoes/${id}/autores`),
                    fetch(`/api/proposicoes/${id}/tramitacoes`),
                    fetch(`/api/proposicoes/${id}/votacoes`),
                    fetch(`/api/proposicoes/${id}/temas`)
                ]);

                const [dataProp, dataAutores, dataTramitacoes, dataVotacoes, dataTemas] = await Promise.all([
                    resProp.json(),
                    resAutores.json(),
                    resTramitacoes.json(),
                    resVotacoes.json(),
                    resTemas.json()
                ]);

                if (dataProp.success) setProposicao(dataProp.proposicao);
                if (dataAutores.success) setAutores(dataAutores.autores);
                if (dataTramitacoes.success) setTramitacoes(dataTramitacoes.tramitacoes);
                if (dataVotacoes.success) setVotacoes(dataVotacoes.votacoes);
                if (dataTemas.success) setTemas(dataTemas.temas);

            } catch (error) {
                console.error('Erro ao buscar dados da proposição:', error);
            } finally {
                setLoading(false);
            }
        }

        if (id) fetchData();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-dark">
                <div className="text-center animate-pulse">
                    <FileText className="h-16 w-16 text-primary mx-auto mb-4" />
                    <p className="text-gray-400 font-bold">Rastreando o caminho da lei...</p>
                </div>
            </div>
        );
    }

    if (!proposicao) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-dark">
                <div className="text-center">
                    <p className="text-gray-400">Proposição não encontrada</p>
                    <button onClick={() => router.back()} className="mt-4 text-primary font-bold hover:underline">Voltar</button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-dark text-white">
            <header className="border-b border-white/10 bg-dark-lighter/50 backdrop-blur-md sticky top-0 z-20">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center gap-4">
                        <button onClick={() => router.back()} className="p-2 rounded-full hover:bg-white/5 transition-colors">
                            <ArrowLeft className="h-6 w-6 text-gray-400" />
                        </button>
                        <div>
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-black text-primary uppercase tracking-widest block">
                                    {proposicao.siglaTipo} {proposicao.numero}/{proposicao.ano}
                                </span>
                                {proposicao.statusProposicao.regime.toLowerCase().includes('urgência') && (
                                    <span className="px-2 py-0.5 rounded bg-red-500 text-white text-[10px] font-black uppercase animate-pulse">
                                        URGÊNCIA
                                    </span>
                                )}
                                {proposicao.statusProposicao.regime.toLowerCase().includes('prioridade') && (
                                    <span className="px-2 py-0.5 rounded bg-orange-500 text-white text-[10px] font-black uppercase">
                                        PRIORIDADE
                                    </span>
                                )}
                            </div>
                            <h1 className="text-xl font-bold truncate max-w-xl">O Caminho das Leis</h1>
                        </div>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8 max-w-5xl">
                {temas.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-6">
                        {temas.map(tema => (
                            <span key={tema.codTema} className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-[10px] font-black text-primary uppercase">
                                {tema.tema}
                            </span>
                        ))}
                    </div>
                )}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Conteúdo Principal */}
                    <div className="lg:col-span-2 space-y-8">
                        <section className="glass-effect rounded-3xl p-8 border border-white/5">
                            <h2 className="text-2xl font-black mb-6">Ementa do Projeto</h2>
                            <p className="text-lg text-gray-300 leading-relaxed font-medium">
                                {proposicao.ementa}
                            </p>
                            {proposicao.keywords && (
                                <div className="flex flex-wrap gap-2 mt-6">
                                    {proposicao.keywords.split(',').map((kw, i) => (
                                        <Link
                                            key={i}
                                            href={`/proposicoes?q=${kw.trim()}`}
                                            className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] font-bold text-gray-400 uppercase hover:bg-primary/20 hover:text-primary transition-all"
                                        >
                                            #{kw.trim()}
                                        </Link>
                                    ))}
                                </div>
                            )}

                            <div className="mt-8 flex gap-4">
                                <a
                                    href={proposicao.urlInteiroTeor}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-6 py-3 bg-primary text-dark rounded-xl font-black text-sm hover:scale-105 transition-all"
                                >
                                    <FileText className="h-4 w-4" />
                                    LER TEXTO INTEGRAL
                                </a>
                            </div>
                        </section>

                        {votacoes.length > 0 && (
                            <section className="glass-effect rounded-3xl p-8 border border-white/5">
                                <h2 className="text-2xl font-black mb-8 flex items-center gap-3 text-yellow-500">
                                    <Vote className="h-6 w-6" />
                                    Histórico de Votações
                                </h2>
                                <div className="space-y-4">
                                    {votacoes.map((vot) => (
                                        <Link
                                            key={vot.id}
                                            href={`/votacao/${vot.id}`}
                                            className="block p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/40 transition-all group"
                                        >
                                            <div className="flex justify-between items-start mb-2">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[10px] font-black text-primary uppercase bg-primary/10 px-2 py-0.5 rounded">
                                                        {vot.siglaOrgao}
                                                    </span>
                                                    <span className="text-[10px] font-bold text-gray-500">
                                                        {format(new Date(vot.data), "dd/MM/yyyy")}
                                                    </span>
                                                </div>
                                                <div className={`text-[10px] font-black uppercase ${vot.aprovacao === 1 ? 'text-green-500' : vot.aprovacao === 0 ? 'text-red-500' : 'text-gray-500'}`}>
                                                    {vot.aprovacao === 1 ? 'Aprovada' : vot.aprovacao === 0 ? 'Rejeitada' : 'Consulte Detalhes'}
                                                </div>
                                            </div>
                                            <p className="text-sm font-bold text-gray-300 group-hover:text-white transition-colors">
                                                {vot.descricao}
                                            </p>
                                        </Link>
                                    ))}
                                </div>
                            </section>
                        )}

                        <section className="glass-effect rounded-3xl p-8 border border-white/5">
                            <h2 className="text-2xl font-black mb-8 flex items-center gap-3">
                                <Clock className="h-6 w-6 text-primary" />
                                Linha do Tempo (Tramitação)
                            </h2>
                            <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary/50 before:via-white/5 before:to-transparent">
                                {tramitacoes.map((t, i) => (
                                    <div key={i} className="relative flex items-start gap-8 group">
                                        <div className={`absolute left-0 mt-1.5 h-10 w-10 flex items-center justify-center rounded-full border-4 border-dark z-10 ${i === 0 ? 'bg-primary text-dark scale-125' : 'bg-dark-card text-gray-500 border-white/5'}`}>
                                            {i === 0 ? <CheckCircle2 className="h-5 w-5" /> : <div className="h-2 w-2 rounded-full bg-current" />}
                                        </div>
                                        <div className="ml-14 flex-1">
                                            <div className="flex flex-wrap items-center gap-2 mb-1">
                                                <span className="text-xs font-black text-primary uppercase">
                                                    {format(new Date(t.dataHora), "dd MMM yyyy", { locale: ptBR })}
                                                </span>
                                                <span className="px-2 py-0.5 bg-white/5 rounded text-[10px] font-black text-gray-500 border border-white/5">
                                                    {t.siglaOrgao}
                                                </span>
                                            </div>
                                            <h3 className={`text-lg font-bold mb-2 ${i === 0 ? 'text-white' : 'text-gray-400'}`}>
                                                {t.descricaoTramitacao}
                                            </h3>
                                            <p className="text-sm text-gray-500 leading-relaxed italic">
                                                {t.despacho}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Lado Direito / Info Sidebar */}
                    <div className="space-y-6">
                        <section className="glass-effect rounded-3xl p-6 border border-white/5">
                            <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-6">Status Atual</h3>
                            <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20 mb-4">
                                <div className="flex items-center gap-3 text-primary mb-2">
                                    <Activity className="h-5 w-5" />
                                    <span className="text-sm font-black uppercase">Situação</span>
                                </div>
                                <p className="text-lg font-bold leading-tight">
                                    {proposicao.statusProposicao.descricaoSituacao || 'Em tramitação'}
                                </p>
                            </div>
                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-gray-500">Regime:</span>
                                    <span className="font-bold">{proposicao.statusProposicao.regime || 'Ordinário'}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-500">Órgão Atual:</span>
                                    <span className="font-bold text-primary">{proposicao.statusProposicao.siglaOrgao}</span>
                                </div>
                            </div>
                        </section>

                        <section className="glass-effect rounded-3xl p-6 border border-white/5">
                            <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                                <Users className="h-4 w-4" />
                                Autores ({autores.length})
                            </h3>
                            <div className="space-y-4">
                                {autores.map((autor, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        {autor.idDeputado ? (
                                            <Link href={`/deputado/${autor.idDeputado}`} className="flex items-center gap-3 group">
                                                <div className="relative h-10 w-10 rounded-full overflow-hidden border border-white/10 group-hover:border-primary transition-colors">
                                                    <Image
                                                        src={`https://www.camara.leg.br/internet/deputado/bandep/${autor.idDeputado}.jpg`}
                                                        alt={autor.nome}
                                                        fill
                                                        className="object-cover"
                                                        sizes="40px"
                                                        onError={(e) => {
                                                            const target = e.target as HTMLImageElement;
                                                            target.src = 'https://www.camara.leg.br/internet/deputado/bandep/0.jpg';
                                                        }}
                                                    />
                                                </div>
                                                <div className="text-sm">
                                                    <p className="font-bold group-hover:text-primary transition-colors line-clamp-1">{autor.nome}</p>
                                                    {(autor.siglaPartido || autor.siglaUf) ? (
                                                        <p className="text-[10px] text-gray-500 font-bold uppercase">
                                                            {autor.siglaPartido || '??'}-{autor.siglaUf || '??'}
                                                        </p>
                                                    ) : (
                                                        <p className="text-[10px] text-primary/50 font-bold uppercase tracking-widest">
                                                            Deputado Federal
                                                        </p>
                                                    )}
                                                </div>
                                            </Link>
                                        ) : (
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                                                    <Building2 className="h-5 w-5 text-gray-500" />
                                                </div>
                                                <div className="text-sm">
                                                    <p className="font-bold">{autor.nome}</p>
                                                    <p className="text-[10px] text-gray-500 font-bold uppercase">{autor.tipo}</p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>

                        <div className="p-6 rounded-3xl border border-dashed border-white/10 flex flex-col items-center text-center">
                            <Scale className="h-8 w-8 text-white/10 mb-2" />
                            <p className="text-xs text-gray-500 font-medium">O Fiscaliza Brasil utiliza dados abertos da Câmara para auditar o legislativo.</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
