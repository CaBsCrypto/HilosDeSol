'use client';

import React from 'react';
import { Variants, motion } from 'framer-motion';
import { ArrowRight, Leaf, Sparkles, Heart } from 'lucide-react';

const Hero = () => {
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 32 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
    };

    const floatingVariants: Variants = {
        animate: {
            y: [0, -12, 0],
            transition: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
            }
        }
    };

    return (
        <section className="relative min-h-[90vh] pt-32 pb-20 overflow-hidden bg-off-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    {/* Left Column */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="flex flex-col space-y-8"
                    >
                        <motion.div variants={itemVariants} className="inline-flex items-center px-4 py-2 rounded-full bg-beige/20 border border-beige/50 text-carbon/80 text-sm font-medium w-max">
                            <span className="mr-2">✦</span> Slow Fashion · Hecho a Mano
                        </motion.div>

                        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-lora text-carbon leading-[1.1]">
                            Cada hebra, <br />
                            <span className="italic text-terracota">tejida con amor</span>
                        </motion.h1>

                        <motion.p variants={itemVariants} className="text-lg md:text-xl text-carbon/70 max-w-xl font-sans leading-relaxed">
                            Ropita hecha a mano 100% lana. Encargos según talla, color o largo. Busca tu diseño favorito y te lo tejemos.
                        </motion.p>

                        <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4">
                            <a
                                href="#proceso"
                                className="bg-terracota text-white px-8 py-4 rounded-sm hover:bg-terracota/90 transition-all font-medium text-lg shadow-md"
                            >
                                Personaliza tu Prenda
                            </a>
                            <a
                                href="#galeria"
                                className="group flex items-center gap-2 border border-carbon/20 px-8 py-4 rounded-sm hover:bg-carbon hover:text-white transition-all font-medium text-lg"
                            >
                                Ver Diseños <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                            </a>
                        </motion.div>

                        <motion.div variants={itemVariants} className="grid grid-cols-3 gap-6 pt-12 border-t border-beige/30">
                            <div>
                                <p className="text-2xl font-bold text-carbon">100%</p>
                                <p className="text-sm text-carbon/60">Lana</p>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-carbon">+200</p>
                                <p className="text-sm text-carbon/60">Prendas Tejidas</p>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-carbon">∞</p>
                                <p className="text-sm text-carbon/60">Posibilidades</p>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right Column */}
                    <div className="relative order-first lg:order-last">
                        <div className="relative aspect-square max-w-[500px] mx-auto">
                            {/* Background gradient */}
                            <div className="absolute inset-0 bg-radial-[at_center] from-beige/40 to-transparent rounded-full scale-110 blur-3xl opacity-60" />

                            {/* Main Illustration Wrapper */}
                            <div className="relative w-full h-full flex items-center justify-center p-8">
                                {/* Simplified SVG Top Crochet Illustration */}
                                <motion.img
                                    src="/logo.png"
                                    alt="hilosdesol mascot"
                                    className="w-[85%] h-[85%] object-contain drop-shadow-2xl z-10"
                                    initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                                    animate={{
                                        opacity: 1,
                                        scale: 1,
                                        rotate: 0,
                                        transition: { duration: 1, ease: "easeOut" }
                                    }}
                                    whileHover={{ scale: 1.05, rotate: 2, transition: { duration: 0.3 } }}
                                />

                                {/* Floating Pills */}
                                <motion.div
                                    variants={floatingVariants}
                                    animate="animate"
                                    className="absolute top-10 right-0 bg-white shadow-lg px-4 py-2 rounded-full flex items-center gap-2 text-carbon text-sm font-medium border border-beige/20"
                                >
                                    <Leaf size={16} className="text-verde" /> 🌿 Sustentable
                                </motion.div>

                                <motion.div
                                    initial={{ y: 20 }}
                                    animate={{ y: [20, 10, 20] }}
                                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute bottom-20 left-0 bg-white shadow-lg px-4 py-2 rounded-full flex items-center gap-2 text-carbon text-sm font-medium border border-beige/20"
                                >
                                    <Sparkles size={16} className="text-beige" /> 🧶 Artesanal
                                </motion.div>

                                <motion.div
                                    initial={{ y: -10 }}
                                    animate={{ y: [-10, 0, -10] }}
                                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute top-1/2 -right-4 bg-white shadow-lg px-4 py-2 rounded-full flex items-center gap-2 text-carbon text-sm font-medium border border-beige/20"
                                >
                                    <Heart size={16} className="text-terracota" /> ♥ Con Amor
                                </motion.div>

                                {/* Floating Tag */}
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    className="absolute bottom-4 right-10 bg-carbon text-off-white px-5 py-3 rounded-sm shadow-xl flex flex-col items-start gap-1"
                                >
                                    <span className="text-xs uppercase tracking-widest opacity-70">hilosdesol</span>
                                    <span className="font-lora italic text-lg leading-none">Tu Diseño · 100% Lana</span>
                                </motion.div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
