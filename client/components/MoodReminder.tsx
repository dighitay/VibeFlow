import React, { useState, useEffect } from 'react';
import { MOODS } from '../constants';

interface MoodReminderProps {
    onSelectMood: (mood: string) => void;
    currentMood: string;
}

const MoodReminder: React.FC<MoodReminderProps> = ({ onSelectMood, currentMood }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Check if user has already interacted with mood today
        const lastSelection = localStorage.getItem('vibeflow_last_mood_date');
        const today = new Date().toDateString();

        if (lastSelection !== today) {
            // Delay visibility for a nice entry effect
            const timer = setTimeout(() => setIsVisible(true), 1500);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleMoodSelect = (mood: string) => {
        localStorage.setItem('vibeflow_last_mood_date', new Date().toDateString());
        onSelectMood(mood);
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/60 backdrop-blur-xl animate-fade-in">
            <div className="max-w-2xl w-full glass rounded-[3rem] p-12 border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.8)] relative overflow-hidden group">
                {/* Animated background glow */}
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-accent/20 rounded-full blur-[100px] animate-pulse pointer-events-none" />
                <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-accent/10 rounded-full blur-[100px] animate-pulse delay-1000 pointer-events-none" />

                <div className="relative z-10 space-y-12">
                    <div className="text-center space-y-4">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-[0.3em] text-white/60 mb-4">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                            </span>
                            Emotional Awareness
                        </div>
                        <h2 className="text-5xl font-black tracking-tighter leading-tight">
                            Hey there! <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">
                                How's your vibe today?
                            </span>
                        </h2>
                        <p className="text-white/40 font-medium text-lg max-w-md mx-auto italic">
                            "Music is what feelings sound like. Pick your mood and let the rhythm find you."
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {Object.entries(MOODS).map(([type, data]) => (
                            <button
                                key={type}
                                onClick={() => handleMoodSelect(type)}
                                className={`flex flex-col items-center gap-4 p-6 rounded-[2rem] transition-all duration-500 border group/btn relative overflow-hidden ${currentMood === type
                                        ? 'bg-white/10 border-white/40 scale-105'
                                        : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20 hover:-translate-y-2'
                                    }`}
                            >
                                {/* Hover Glow */}
                                <div
                                    className="absolute inset-0 opacity-0 group-hover/btn:opacity-20 transition-opacity blur-2xl"
                                    style={{ backgroundColor: data.color }}
                                />

                                <span className="text-5xl group-hover/btn:scale-125 transition-transform duration-500 z-10 drop-shadow-2xl">
                                    {data.emoji}
                                </span>
                                <span className="font-black uppercase tracking-widest text-xs z-10">
                                    {data.label}
                                </span>
                            </button>
                        ))}
                    </div>

                    <div className="text-center pt-4">
                        <button
                            onClick={() => setIsVisible(false)}
                            className="text-white/30 hover:text-white/100 font-bold uppercase tracking-[0.2em] text-[10px] transition-all"
                        >
                            Skip for now, just let me listen
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MoodReminder;
