'use client';

import { Scale, Github, Twitter, Mail } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
    return (
        <footer className="border-t border-white/5 bg-dark-lighter/30 py-12 mt-20">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-6 group">
                            <div className="p-1.5 rounded-lg bg-primary group-hover:scale-110 transition-transform">
                                <Scale className="h-5 w-5 text-dark" />
                            </div>
                            <span className="text-xl font-black tracking-tighter">FISCALIZA<span className="text-primary text-2xl">.</span>BRASIL</span>
                        </Link>
                        <p className="text-gray-500 max-w-sm leading-relaxed">
                            O Fiscaliza Brasil é uma plataforma independente que utiliza dados abertos para promover a transparência e a participação cidadã no legislativo federal.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6 uppercase text-xs tracking-widest">Plataforma</h4>
                        <ul className="space-y-4 text-sm font-medium text-gray-500">
                            <li><Link href="/" className="hover:text-primary transition-colors">Deputados</Link></li>
                            <li><Link href="/proposicoes" className="hover:text-primary transition-colors">Projetos de Lei</Link></li>
                            <li><Link href="/#votacoes" className="hover:text-primary transition-colors">Últimas Votações</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6 uppercase text-xs tracking-widest">Transparência</h4>
                        <ul className="space-y-4 text-sm font-medium text-gray-500">
                            <li><a href="https://dadosabertos.camara.leg.br/" target="_blank" className="hover:text-primary transition-colors">Dados Abertos Câmara</a></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Metodologia</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Sobre o Projeto</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-xs text-gray-600">
                        © {new Date().getFullYear()} Fiscaliza Brasil. Desenvolvido para o exercício da democracia.
                    </p>
                    <div className="flex gap-4">
                        <div className="p-2 rounded-full bg-white/5 hover:bg-primary hover:text-dark transition-all cursor-pointer">
                            <Github className="h-4 w-4" />
                        </div>
                        <div className="p-2 rounded-full bg-white/5 hover:bg-primary hover:text-dark transition-all cursor-pointer">
                            <Twitter className="h-4 w-4" />
                        </div>
                        <div className="p-2 rounded-full bg-white/5 hover:bg-primary hover:text-dark transition-all cursor-pointer">
                            <Mail className="h-4 w-4" />
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
