'use client';

import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
}

export function SearchBar({ value, onChange, placeholder = "Buscar deputado...", className }: SearchBarProps) {
    return (
        <div className={cn("relative w-full max-w-2xl mx-auto", className)}>
            <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    className={cn(
                        "w-full pl-12 pr-4 py-4 rounded-xl",
                        "glass-effect text-white placeholder:text-gray-400",
                        "focus-ring transition-all duration-300",
                        "text-lg"
                    )}
                    aria-label="Buscar deputado"
                />
            </div>
        </div>
    );
}
