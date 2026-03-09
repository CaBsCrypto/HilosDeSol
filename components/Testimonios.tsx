'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonios = [
    {
        name: 'Lucía M.',
        city: 'Madrid',
        quote: 'El top que pedí es increíble. El algodón es súper suave y se nota el cariño en cada punto. ¡Repetiré seguro!',
        emoji: '👩‍🦰'
    },
    {
        name: 'Camila R.',
        city: 'Barcelona',
        quote: 'Me encanta que pude elegir el color exacto. El proceso de encargo fue muy fácil y llegó antes de lo esperado.',
        emoji: '👩‍🎨'
    },
    {
        name: 'Elena S.',
        city: 'Valencia',
        quote: 'Buscaba slow fashion real y aquí lo encontré. Una prenda única que sé que me durará años. Gracias.',
        emoji: '👩‍💻'
    },
];

const Testimonios = () => {
    return (
        <section className="py-24 bg-beige/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-lora text-carbon italic">Lo que dicen <span className="not-italic text-terracota">nuestras clientas</span></h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonios.map((t, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="bg-white p-8 rounded-sm shadow-sm border border-beige/20 relative"
                        >
                            <div className="flex gap-1 mb-6">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} className="fill-terracota text-terracota" />
                                ))}
                            </div>
                            <p className="text-carbon/80 font-lora italic text-lg leading-relaxed mb-8">
                                "{t.quote}"
                            </p>
                            <div className="flex items-center gap-4">
                                <span className="text-3xl bg-beige/20 w-12 h-12 flex items-center justify-center rounded-full">
                                    {t.emoji}
                                </span>
                                <div>
                                    <h4 className="font-bold text-carbon">{t.name}</h4>
                                    <p className="text-xs text-carbon/50 uppercase tracking-widest">{t.city}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonios;
