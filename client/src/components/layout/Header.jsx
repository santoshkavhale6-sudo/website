"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingBag, Search, Menu, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-b border-transparent",
                isScrolled ? "bg-background/80 backdrop-blur-md py-3 border-border/10 shadow-sm" : "bg-transparent py-6"
            )}
        >
            <div className="container-custom flex items-center justify-between">
                {/* Mobile Menu Toggle */}
                <button className="lg:hidden p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                    <Menu className="w-6 h-6" />
                </button>

                {/* Navigation - Desktop */}
                <nav className="hidden lg:flex items-center gap-8">
                    {['Rings', 'Necklaces', 'Earrings', 'Gifts'].map((item) => (
                        <Link
                            key={item}
                            href={`/shop?category=${item.toLowerCase()}`}
                            className="text-sm font-medium uppercase tracking-widest hover:text-primary transition-colors"
                        >
                            {item}
                        </Link>
                    ))}
                </nav>

                {/* Logo */}
                <Link href="/" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <h1 className="text-2xl font-heading font-bold tracking-[0.2em]">LUMIÈRE</h1>
                </Link>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <button className="p-2 hover:text-primary transition-colors">
                        <Search className="w-5 h-5" />
                    </button>
                    <button className="p-2 hover:text-primary transition-colors hidden sm:block">
                        <User className="w-5 h-5" />
                    </button>
                    <button className="p-2 hover:text-primary transition-colors relative">
                        <ShoppingBag className="w-5 h-5" />
                        <span className="absolute top-1 right-0 bg-primary text-primary-foreground text-[10px] w-4 h-4 flex items-center justify-center rounded-full">0</span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
