'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

const galleryItems = [
    { id: '1', nombre: 'Top Magnolia', precio: '$45.000', color: 'bg-[#ECCBA1]', emoji: '🧶', span: 'row-span-2' },
    { id: '2', nombre: 'Cardigan Brisa', precio: '$85.000', color: 'bg-[#82927C]', emoji: '🌿', span: '' },
    { id: '3', nombre: 'Beanie Otoñal', precio: '$15.000', color: 'bg-[#C84C3F]', emoji: '🍂', span: '' },
    { id: '4', nombre: 'Top Arena', precio: '$42.000', color: 'bg-[#D9C5B2]', emoji: '✨', span: '' },
    { id: '5', nombre: 'Chalina Rosa', precio: '$32.000', color: 'bg-[#D2A1A1]', emoji: '🌸', span: '' },
];

const Galeria = () => {
    return (
        <section id="galeria" className="py-24 bg-beige/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-lora text-carbon mb-4">Los <span className="italic text-terracota">Diseños</span></h2>
                    <p className="text-carbon/60 max-w-2xl mx-auto">Selección de nuestras piezas más queridas. Todas pueden ser personalizadas en tu color y lana favorita.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
                    {galleryItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`group relative overflow-hidden rounded-sm cursor-pointer ${item.span}`}
                        >
                            {/* Image Placeholder */}
                            <div className={`w-full h-full ${item.color} flex items-center justify-center transition-transform duration-700 group-hover:scale-110`}>
                                <span className="text-8xl filter grayscale opacity-20 group-hover:grayscale-0 group-hover:opacity-40 transition-all duration-500">
                                    {item.emoji}
                                </span>
                            </div>

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-carbon/0 group-hover:bg-carbon/60 transition-all duration-300 flex flex-col justify-end p-8">
                                <div className="translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                                    <p className="text-white/70 text-sm mb-1 uppercase tracking-widest">{item.precio}</p>
                                    <h3 className="text-white text-2xl font-lora mb-4">{item.nombre}</h3>
                                    <a
                                        href="#proceso"
                                        className="inline-flex items-center gap-2 bg-terracota text-white px-6 py-2 rounded-sm text-sm font-medium hover:bg-white hover:text-carbon transition-colors"
                                    >
                                        <ShoppingBag size={16} /> Encargar ahora
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Galeria;
