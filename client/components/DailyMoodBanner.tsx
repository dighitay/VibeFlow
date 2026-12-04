import React, { useState, useEffect } from 'react';
import { MOODS } from '../constants';

interface DailyMoodBannerProps {
    onSelectMood: (mood: string) => void;
    currentMood: string;
}

const DailyMoodBanner: React.FC<DailyMoodBannerProps> = ({ onSelectMood, currentMood }) => {
    const [shouldShow, setShouldShow] = useState(false);

    useEffect(() => {
        // Show on every refresh/login as requested
        setShouldShow(true);
    }, []);

    const handleMoodSelect = (mood: string) => {
        onSelectMood(mood);
        setShouldShow(false);
    };

    if (!shouldShow) return null;

    return (
        <div className="mb-12 animate-slide-up">
            <div className="relative overflow-hidden glass rounded-[3rem] p-8 border border-white/10 group bg-white/[0.02]">
                {/* Decorative background pulse */}
                <div className="absolute -top-12 -right-12 w-64 h-64 bg-accent/20 rounded-full blur-[80px] animate-pulse pointer-events-none" />

                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                    <div className="flex-1 text-center md:text-left space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-[10px] font-black uppercase tracking-[0.2em] text-accent">
                            Daily Check-in
                        </div>
                        <h2 className="text-3xl font-black tracking-tight leading-none text-white">
                            How’s your heart feeling <span className="italic opacity-50">right now?</span>
                        </h2>
                        <p className="text-white/40 text-sm font-medium">
                            Take a moment to check in with yourself. Your music will follow your lead.
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-4">
                        {Object.entries(MOODS).map(([type, data]) => (
                            <button
                                key={type}
                                onClick={() => handleMoodSelect(type)}
                                className="group/mood bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 p-4 rounded-2xl transition-all hover:-translate-y-1 flex flex-col items-center gap-2"
                            >
                                <span className="text-2xl group-hover/mood:scale-125 transition-transform duration-300">
                                    {data.emoji}
                                </span>
                                <span className="text-[10px] font-black uppercase tracking-widest opacity-40 group-hover/mood:opacity-100 transition-opacity">
                                    {data.label}
                                </span>
                            </button>
                        ))}

                        <button
                            onClick={() => {
                                setShouldShow(false);
                            }}
                            className="px-4 py-2 text-[9px] font-black uppercase tracking-widest opacity-20 hover:opacity-100 transition-all border border-transparent hover:border-white/10 rounded-xl"
                        >
                            Dismiss
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DailyMoodBanner;
