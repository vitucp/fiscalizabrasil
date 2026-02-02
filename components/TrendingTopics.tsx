'use client';

import { useEffect, useState } from 'react';
import { TrendingUp, Hash } from 'lucide-react';
import Link from 'next/link';

export function TrendingTopics() {
    const [trending, setTrending] = useState<{ label: string, value: number }[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchTrending() {
            try {
                const res = await fetch('/api/proposicoes/trending');
                const data = await res.json();
                if (data.success) {
                    setTrending(data.trending);
                }
            } catch (error) {
                console.error('Erro ao buscar trending topics:', error);
            } finally {
                setLoading(false);
            }
        }
        fetchTrending();
    }, []);

    if (loading) {
        return (
            <div className="glass-effect rounded-3xl p-6 border border-white/5 animate-pulse">
                <div className="h-4 w-32 bg-white/10 rounded mb-6" />
                <div className="space-y-4">
                    {[1, 2, 3, 4, 5].map(i => (
                        <div key={i} className="h-10 w-full bg-white/5 rounded-xl" />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="glass-effect rounded-3xl p-6 border border-white/5 sticky top-24">
            <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-primary" />
                Temas em Alta (Semana)
            </h3>

            <div className="space-y-2">
                {trending.map((topic, i) => (
                    <Link
                        key={i}
                        href={`/proposicoes?q=${topic.label}`}
                        className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-transparent hover:border-primary/20 hover:bg-primary/5 transition-all group"
                    >
                        <div className="flex items-center gap-3">
                            <span className="text-xs font-black text-gray-600 group-hover:text-primary transition-colors">#{(i + 1).toString().padStart(2, '0')}</span>
                            <span className="text-sm font-bold text-gray-300 group-hover:text-white transition-colors capitalize">{topic.label}</span>
                        </div>
                        <span className="text-[10px] font-black text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                            {topic.value} PLs
                        </span>
                    </Link>
                ))}
            </div>

            <div className="mt-8 p-4 rounded-2xl bg-primary/5 border border-primary/10">
                <p className="text-[10px] text-gray-500 font-medium leading-relaxed">
                    Análise baseada nos últimos 100 projetos protocolados na Câmara dos Deputados.
                </p>
            </div>
        </div>
    );
}
