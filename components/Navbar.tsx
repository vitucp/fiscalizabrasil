'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Scale, Users, FileText, Vote } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Navbar() {
    const pathname = usePathname();

    const navItems = [
        { href: '/', label: 'Deputados', icon: Users },
        { href: '/proposicoes', label: 'Leis em Pauta', icon: FileText },
        { href: '/#votacoes', label: 'Votações', icon: Vote },
    ];

    return (
        <header className="border-b border-white/10 bg-dark-lighter/80 backdrop-blur-md sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="p-1.5 rounded-lg bg-primary group-hover:scale-110 transition-transform shadow-lg shadow-primary/20">
                        <Scale className="h-5 w-5 text-dark" />
                    </div>
                    <span className="text-xl font-black tracking-tighter">FISCALIZA<span className="text-primary text-2xl">.</span>BRASIL</span>
                </Link>

                <nav className="hidden md:flex items-center gap-1">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all",
                                    isActive
                                        ? "bg-primary text-dark"
                                        : "text-gray-400 hover:text-white hover:bg-white/5"
                                )}
                            >
                                <Icon className="h-4 w-4" />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="flex items-center gap-4">
                    {/* Mobile menu could go here */}
                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" title="Sistema Online" />
                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest hidden sm:block">Dados Oficiais</span>
                </div>
            </div>
        </header>
    );
}
