import React from 'react';
import { Instagram, Facebook, Mail } from 'lucide-react';
import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="bg-[#222] text-white/50 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-2 lg:col-span-1">
                        <Link href="/" className="inline-block mb-6">
                            <img src="/logo.png" alt="hilosdesol logo" className="h-10 w-auto object-contain brightness-0 invert" />
                        </Link>
                        <p className="max-w-xs leading-relaxed mb-6">
                            Ropita hecha a mano 100% lana. Cada hebra cuenta una historia de dedicación y amor.
                        </p>
                        <div className="flex gap-4">
                            <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-terracota hover:text-white transition-all">
                                <Instagram size={18} />
                            </button>
                            <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-terracota hover:text-white transition-all">
                                <Facebook size={18} />
                            </button>
                            <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-terracota hover:text-white transition-all">
                                <Mail size={18} />
                            </button>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Productos</h4>
                        <ul className="space-y-4">
                            <li><Link href="#galeria" className="hover:text-terracota transition-colors">Tops Calados</Link></li>
                            <li><Link href="#galeria" className="hover:text-terracota transition-colors">Cardigans</Link></li>
                            <li><Link href="#galeria" className="hover:text-terracota transition-colors">Accesorios</Link></li>
                            <li><Link href="#galeria" className="hover:text-terracota transition-colors">Línea Invierno</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Información</h4>
                        <ul className="space-y-4">
                            <li><Link href="#filosofia" className="hover:text-terracota transition-colors">Nuestra Historia</Link></li>
                            <li><Link href="#proceso" className="hover:text-terracota transition-colors">Cómo Cuidar tu Prenda</Link></li>
                            <li><Link href="#" className="hover:text-terracota transition-colors">Envíos y Devoluciones</Link></li>
                            <li><Link href="#" className="hover:text-terracota transition-colors">Guía de Tallas</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Contacto</h4>
                        <p className="mb-4">¿Tienes dudas?</p>
                        <p className="text-white font-medium mb-1">hola@hilosdesol.com</p>
                        <p className="text-white font-medium">+34 000 000 000</p>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs tracking-widest uppercase">
                    <p>© {new Date().getFullYear()} hilosdesol. Hecho con amor.</p>
                    <div className="flex gap-8">
                        <Link href="#" className="hover:text-white transition-colors">Privacidad</Link>
                        <Link href="#" className="hover:text-white transition-colors">Términos</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
