'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Cómo Funciona', href: '#proceso' },
        { name: 'Colección', href: '#galeria' },
        { name: 'Nuestra Historia', href: '#filosofia' },
    ];

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled
                ? 'bg-off-white/80 backdrop-blur-md border-b border-beige/30 py-3'
                : 'bg-transparent py-5'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <Link href="/" className="flex items-center">
                        <img src="/logo.png" alt="hilosdesol logo" className="h-12 w-auto object-contain" />
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-carbon hover:text-terracota transition-colors font-medium"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            href="#proceso"
                            className="bg-terracota text-white px-6 py-2.5 rounded-sm hover:bg-terracota/90 transition-all transform hover:scale-105 shadow-sm font-medium flex items-center gap-2"
                        >
                            Hacer Encargo
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-carbon p-2"
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-off-white border-b border-beige/20 overflow-hidden"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block text-lg text-carbon hover:text-terracota py-2 font-medium"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link
                                href="#proceso"
                                onClick={() => setIsOpen(false)}
                                className="block bg-terracota text-white text-center px-6 py-3 rounded-sm font-medium"
                            >
                                Hacer Encargo
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
