'use client';

import React from 'react';
import { motion } from 'framer-motion';

const CTAFinal = () => {
    return (
        <section className="py-24 bg-terracota overflow-hidden relative">
            {/* Decorative Radial Gradient */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle,rgba(255,255,255,0.15)_0%,transparent_70%)] pointer-events-none" />

            <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-lora text-white mb-8"
                >
                    ¿Lista para tu <span className="italic">prenda única?</span>
                </motion.h2>
                <p className="text-white/80 text-lg md:text-xl mb-12 max-w-2xl mx-auto">
                    Cada temporada tiene sus lanas. Empieza hoy tu encargo y disfruta de una pieza tejida exclusivamente para ti.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                        href="#proceso"
                        className="bg-white text-terracota px-10 py-4 rounded-sm font-bold text-lg hover:bg-off-white transition-all shadow-lg"
                    >
                        Hacer Mi Encargo
                    </a>
                    <a
                        href="#galeria"
                        className="border-2 border-white text-white px-10 py-4 rounded-sm font-bold text-lg hover:bg-white hover:text-terracota transition-all"
                    >
                        Ver Colección
                    </a>
                </div>
            </div>
        </section>
    );
};

export default CTAFinal;
