'use client';

import React from 'react';

const KeywordsStrip = () => {
    const keywords = [
        'Hilosdesol', 'Hecho a mano', 'Slow Fashion', '100% Lana',
        'Artesanía', 'Personalizado', 'Sustentable', 'Natural'
    ];

    return (
        <div className="bg-carbon py-8 overflow-hidden border-y border-terracota/20">
            <div className="animate-marquee whitespace-nowrap">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="flex items-center gap-12 px-6">
                        {keywords.map((word, idx) => (
                            <React.Fragment key={idx}>
                                <span className="text-off-white text-3xl font-lora uppercase tracking-widest">
                                    {word}
                                </span>
                                <span className="text-terracota text-2xl">✦</span>
                            </React.Fragment>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default KeywordsStrip;
