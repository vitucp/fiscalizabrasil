'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Building2, MapPin, Mail } from 'lucide-react';
import { Deputado } from '@/types/deputado';
import { cn } from '@/lib/utils';

interface DeputadoCardProps {
    deputado: Deputado;
    className?: string;
}

export function DeputadoCard({ deputado, className }: DeputadoCardProps) {
    return (
        <Link href={`/deputado/${deputado.id}`}>
            <div className={cn(
                "glass-effect rounded-xl p-6 hover-lift group",
                "cursor-pointer",
                className
            )}>
                <div className="flex flex-col items-center text-center space-y-4">
                    {/* Avatar */}
                    <div className="relative w-24 h-24 rounded-full overflow-hidden ring-2 ring-primary/20 group-hover:ring-primary transition-all">
                        <Image
                            src={deputado.urlFoto}
                            alt={`Foto de ${deputado.nome}`}
                            fill
                            className="object-cover"
                            sizes="96px"
                            unoptimized
                            onError={(e) => {
                                // Fallback para quando a foto não carregar
                                const target = e.target as HTMLImageElement;
                                target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(deputado.nome)}&background=CDFF00&color=1a1a1a&size=96`;
                            }}
                        />
                    </div>

                    {/* Nome */}
                    <h3 className="font-semibold text-lg leading-tight">
                        {deputado.nome}
                    </h3>

                    {/* Informações */}
                    <div className="space-y-2 w-full">
                        {/* Partido */}
                        <div className="flex items-center justify-center gap-2 text-sm">
                            <Building2 className="h-4 w-4 text-primary" />
                            <span className="font-medium text-primary">
                                {deputado.siglaPartido}
                            </span>
                        </div>

                        {/* UF */}
                        <div className="flex items-center justify-center gap-2 text-sm text-gray-300">
                            <MapPin className="h-4 w-4" />
                            <span>{deputado.siglaUf}</span>
                        </div>

                        {/* Email */}
                        {deputado.email && (
                            <div className="flex items-center justify-center gap-2 text-xs text-gray-400 truncate">
                                <Mail className="h-3 w-3 flex-shrink-0" />
                                <span className="truncate">{deputado.email}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    );
}

export function DeputadoCardSkeleton() {
    return (
        <div className="glass-effect rounded-xl p-6 animate-pulse">
            <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-24 h-24 rounded-full bg-gray-700" />
                <div className="h-6 bg-gray-700 rounded w-3/4" />
                <div className="space-y-2 w-full">
                    <div className="h-4 bg-gray-700 rounded w-1/2 mx-auto" />
                    <div className="h-4 bg-gray-700 rounded w-1/3 mx-auto" />
                </div>
            </div>
        </div>
    );
}
