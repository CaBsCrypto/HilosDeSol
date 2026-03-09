'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { encargoSchema, type EncargoFormData } from '@/lib/types';
import { Send, CheckCircle2, Loader2 } from 'lucide-react';

const steps = [
    { id: '01', title: 'Elige tu diseño', desc: 'Explora nuestra galería o envíanos una inspiración.' },
    { id: '02', title: 'Personaliza detalles', desc: 'Define talla, color favorito y largo deseado.' },
    { id: '03', title: 'Confirmamos tu encargo', desc: 'Validamos detalles y tiempo de entrega estimado.' },
    { id: '04', title: 'Lo tejemos para ti', desc: 'Cada hebra se teje con cuidado, calidez y dedicación.' },
    { id: '05', title: '¡Recibe tu pieza única!', desc: 'Enviamos tu prenda de lana lista para estrenar.' },
];

const colors = [
    { name: 'Beige Natural', hex: '#ECCBA1' },
    { name: 'Terracota', hex: '#C84C3F' },
    { name: 'Verde Azulado', hex: '#5A9C96' },
    { name: 'Blanco Roto', hex: '#F5F5DC' },
    { name: 'Gris Carbón', hex: '#363636' },
    { name: 'Verde Oliva', hex: '#82927C' },
    { name: 'Rosa Viejo', hex: '#D2A1A1' },
    { name: 'Arena', hex: '#D9C5B2' },
];

const Proceso = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
        reset
    } = useForm<EncargoFormData>({
        resolver: zodResolver(encargoSchema),
        defaultValues: {
            color: '#ECCBA1',
            talla: 'M'
        }
    });

    const selectedColor = watch('color');

    const onSubmit = async (data: EncargoFormData) => {
        setIsSubmitting(true);
        try {
            const response = await fetch('/api/encargo', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (response.ok) {
                setIsSuccess(true);
                reset();
                setTimeout(() => setIsSuccess(false), 5000);
            }
        } catch (error) {
            console.error('Error al enviar:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="proceso" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16">

                    {/* Steps Column */}
                    <div>
                        <h2 className="text-4xl font-lora text-carbon mb-12">Cómo <span className="italic text-terracota">funciona</span></h2>
                        <div className="space-y-0">
                            {steps.map((step) => (
                                <div key={step.id} className="group relative border-b border-beige/30 py-8 first:pt-0">
                                    <div className="flex gap-6 items-start">
                                        <span className="text-6xl font-lora font-bold text-terracota/10 group-hover:text-terracota/20 transition-colors leading-none pt-1">
                                            {step.id}
                                        </span>
                                        <div>
                                            <h3 className="text-xl font-bold text-carbon mb-2">{step.title}</h3>
                                            <p className="text-carbon/60">{step.desc}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Form Column */}
                    <div className="relative">
                        <div className="bg-white p-8 md:p-12 rounded-sm shadow-[0_20px_50px_rgba(200,76,63,0.08)] border border-beige/10">
                            <h3 className="text-2xl font-lora text-carbon mb-8">Empieza tu encargo</h3>

                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-carbon/70 mb-2">Nombre</label>
                                        <input
                                            {...register('nombre')}
                                            placeholder="Tu nombre completo"
                                            className={`w-full px-4 py-3 bg-beige/5 border ${errors.nombre ? 'border-red-400' : 'border-beige/20'} focus:border-terracota outline-none rounded-sm transition-all`}
                                        />
                                        {errors.nombre && <p className="text-red-500 text-xs mt-1">{errors.nombre.message}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-carbon/70 mb-2">WhatsApp o Email</label>
                                        <input
                                            {...register('contacto')}
                                            placeholder="Para contactarte"
                                            className={`w-full px-4 py-3 bg-beige/5 border ${errors.contacto ? 'border-red-400' : 'border-beige/20'} focus:border-terracota outline-none rounded-sm transition-all`}
                                        />
                                        {errors.contacto && <p className="text-red-500 text-xs mt-1">{errors.contacto.message}</p>}
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-carbon/70 mb-2">Prenda</label>
                                        <select
                                            {...register('prenda')}
                                            className="w-full px-4 py-3 bg-beige/5 border border-beige/20 focus:border-terracota outline-none rounded-sm transition-all appearance-none"
                                        >
                                            <option value="">Selecciona...</option>
                                            <option value="top">Top</option>
                                            <option value="cardigan">Cardigan</option>
                                            <option value="beanie">Gorro / Beanie</option>
                                            <option value="scarf">Bufanda</option>
                                            <option value="custom">Prenda personalizada</option>
                                        </select>
                                        {errors.prenda && <p className="text-red-500 text-xs mt-1">{errors.prenda.message}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-carbon/70 mb-2">Talla</label>
                                        <div className="flex gap-2">
                                            {["XS", "S", "M", "L", "XL"].map((t) => (
                                                <button
                                                    key={t}
                                                    type="button"
                                                    onClick={() => setValue('talla', t as any)}
                                                    className={`flex-1 py-3 text-sm font-medium rounded-sm border transition-all ${watch('talla') === t ? 'bg-carbon text-white border-carbon' : 'bg-white border-beige/30 text-carbon/60'}`}
                                                >
                                                    {t}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-carbon/70 mb-2">Elige un color</label>
                                    <div className="flex flex-wrap gap-3">
                                        {colors.map((color) => (
                                            <button
                                                key={color.name}
                                                type="button"
                                                onClick={() => setValue('color', color.hex)}
                                                className={`w-10 h-10 rounded-full border-2 transition-all p-0.5 ${selectedColor === color.hex ? 'border-terracota' : 'border-transparent'}`}
                                                title={color.name}
                                            >
                                                <div
                                                    className="w-full h-full rounded-full"
                                                    style={{ backgroundColor: color.hex }}
                                                />
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-carbon/70 mb-2">Notas adicionales (opcional)</label>
                                    <textarea
                                        {...register('notas')}
                                        rows={3}
                                        placeholder="Largo deseado, combinaciones de colores..."
                                        className="w-full px-4 py-3 bg-beige/5 border border-beige/20 focus:border-terracota outline-none rounded-sm transition-all resize-none"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-terracota text-white py-4 rounded-sm font-medium text-lg hover:bg-terracota/90 transition-all flex items-center justify-center gap-3 disabled:opacity-70"
                                >
                                    {isSubmitting ? (
                                        <Loader2 className="animate-spin" />
                                    ) : (
                                        <>
                                            <Send size={20} /> Enviar Solicitud
                                        </>
                                    )}
                                </button>

                                {isSuccess && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="bg-verde/10 text-verde p-4 rounded-sm flex items-center gap-3 border border-verde/20"
                                    >
                                        <CheckCircle2 size={20} />
                                        <span>¡Solicitud enviada! Nos contactaremos pronto.</span>
                                    </motion.div>
                                )}
                            </form>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Proceso;
