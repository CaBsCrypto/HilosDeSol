'use client';

import React from 'react';
import { motion } from 'framer-motion';

const valores = [
    { icon: '🧶', title: '100% Hecho a Mano', desc: 'Cada puntada es única y realizada con paciencia artesanal.' },
    { icon: '🌿', title: 'Lana Natural', desc: 'Utilizamos lanas naturales de alta calidad, suaves y cálidas.' },
    { icon: '✨', title: 'Totalmente Personalizado', desc: 'Tú eliges el color, la talla y el largo. Creamos algo solo para ti.' },
    { icon: '♻️', title: 'Slow Fashion', desc: 'Frente al consumo masivo, apostamos por prendas duraderas de calidad.' },
    { icon: '💛', title: 'Con Intención', desc: 'Tejemos cada pieza con amor, pensando en quién la llevará puesta.' },
    { icon: '🏡', title: 'Pequeño Emprendimiento', desc: 'Apoyas el trabajo local y la preservación de técnicas ancestrales.' },
];

const Valores = () => {
    return (
        <section id="valores" className="py-24 bg-off-white relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 mb-20 items-end">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-lora text-carbon mb-6">
                            Valores que nos <br />
                            <span className="italic text-terracota">hacen únicos</span>
                        </h2>
                    </div>
                    <div className="pb-2">
                        <p className="text-lg text-carbon/70 font-sans border-l-2 border-beige pl-6">
                            Creemos en una moda que respeta los tiempos de la naturaleza y el valor del trabajo manual. Cada prenda cuenta una historia de dedicación.
                        </p>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {valores.map((valor, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ y: -8 }}
                            className="group bg-beige/10 p-10 rounded-sm border border-beige/30 relative overflow-hidden transition-all hover:bg-beige/20 shadow-sm"
                        >
                            <div className="text-4xl mb-6">{valor.icon}</div>
                            <h3 className="text-xl font-bold text-carbon mb-4 group-hover:text-terracota transition-colors">
                                {valor.title}
                            </h3>
                            <p className="text-carbon/60 leading-relaxed font-sans">
                                {valor.desc}
                            </p>

                            {/* Animated bottom line */}
                            <div className="absolute bottom-0 left-0 h-1 bg-terracota w-0 group-hover:w-full transition-all duration-500" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Valores;
