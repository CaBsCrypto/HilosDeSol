'use client';

import React from 'react';
import { motion } from 'framer-motion';

const Filosofia = () => {
    const pillars = [
        { title: 'Producción Consciente', desc: 'No generamos stock masivo. Solo tejemos lo que será vestido.' },
        { title: 'Trabajo Justo', desc: 'Respetamos los tiempos de creación y el valor del oficio artesanal.' },
        { title: 'Materiales Naturales', desc: 'Priorizamos las lanas naturales por su calidez y nobleza.' },
        { title: 'Co-creación', desc: 'Tú eres parte del diseño. Tejemos prendas que reflejan tu esencia.' },
    ];

    return (
        <section id="filosofia" className="py-24 bg-carbon text-off-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-lora mb-8">Nuestra <span className="italic text-terracota">Filosofía</span></h2>
                        <div className="space-y-6 text-white/70 text-lg leading-relaxed">
                            <p>
                                hilosdesol nace de la necesidad de volver a lo tangible. En un mundo de moda efímera, elegimos la lentitud de la lana y las agujas.
                            </p>
                            <p>
                                Cada prenda es el resultado de horas de dedicación. No buscamos la perfección industrial, sino la belleza de lo hecho a mano, donde cada hebra cuenta una historia.
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-4">
                        {pillars.map((pillar, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group p-6 border-l-2 border-terracota/30 hover:border-terracota bg-white/5 hover:bg-white/10 transition-all"
                            >
                                <h3 className="text-xl font-bold mb-2 group-hover:text-terracota transition-colors">{pillar.title}</h3>
                                <p className="text-white/60">{pillar.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Filosofia;
