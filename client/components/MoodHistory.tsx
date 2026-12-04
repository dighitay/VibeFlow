import React, { useEffect, useState } from 'react';
import { getMoodHistory } from '../services/activityService.js';

interface MoodHistoryItem {
    _id: string;
    email: string;
    mood: string;
    songs: { title: string; artist: string; playedAt: string }[];
    playedAt: string;
}

interface MoodHistoryProps {
    userEmail: string;
    accentColor: string;
}

export const MoodHistory: React.FC<MoodHistoryProps> = ({ userEmail, accentColor }) => {
    const [history, setHistory] = useState<MoodHistoryItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [expandedId, setExpandedId] = useState<string | null>(null);

    useEffect(() => {
        const fetchHistory = async () => {
            if (!userEmail) return;
            const data = await getMoodHistory(userEmail);
            setHistory(data);
            setLoading(false);
        };
        fetchHistory();
    }, [userEmail]);

    if (loading) {
        return <div className="animate-pulse text-white/20 font-black tracking-widest text-center py-10">LOADING HISTORY...</div>;
    }

    if (history.length === 0) {
        return (
            <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-12 text-center">
                <p className="text-white/40 font-bold tracking-wide italic">No mood history recorded yet. Start listening to save your vibes!</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <h3 className="text-2xl font-black mb-8 tracking-tight flex items-center gap-4">
                <span>Recent Mood Swings</span>
                <div className="h-px flex-grow bg-white/10"></div>
            </h3>

            <div className="relative border-l-2 border-white/10 ml-4 pl-8 space-y-10">
                {history.map((item) => (
                    <div key={item._id} className="relative group">
                        {/* Timeline Dot */}
                        <div
                            className="absolute -left-[41px] top-6 w-4 h-4 rounded-full border-2 border-zinc-900 shadow-[0_0_10px_rgba(255,255,255,0.2)] z-10 transition-transform group-hover:scale-125"
                            style={{ backgroundColor: accentColor }}
                        ></div>

                        <div
                            onClick={() => setExpandedId(expandedId === item._id ? null : item._id)}
                            className={`bg-white/5 border border-white/10 p-6 rounded-[2.5rem] hover:bg-white/10 transition-all cursor-pointer group-hover:translate-x-2 relative ${expandedId === item._id ? 'ring-2 ring-white/20 bg-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.3)]' : ''}`}
                        >
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex items-center gap-3">
                                    <h4 className="text-xl font-black tracking-tighter" style={{ color: accentColor }}>
                                        {item.mood}
                                    </h4>
                                    <svg
                                        className={`w-4 h-4 transition-transform duration-500 ${expandedId === item._id ? 'rotate-180' : ''}`}
                                        fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-widest opacity-40">
                                    {new Date(item.playedAt).toLocaleDateString()}
                                </span>
                            </div>
                            <p className="text-sm font-bold text-white/60">
                                You felt {item.mood.toLowerCase()} at {new Date(item.playedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.
                            </p>

                            {/* Expandable Songs List */}
                            {expandedId === item._id && (
                                <div className="mt-8 pt-6 border-t border-white/10 space-y-3 animate-in fade-in slide-in-from-top-4 duration-500">
                                    <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-30 mb-4 ml-1">Playback History</p>
                                    {item.songs && item.songs.length > 0 ? (
                                        item.songs.map((song, sIdx) => (
                                            <div key={sIdx} className="flex items-center gap-4 bg-white/5 p-4 rounded-3xl hover:bg-white/10 transition-all group/song">
                                                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[10px] font-black opacity-30 group-hover/song:bg-white group-hover/song:text-black group-hover/song:opacity-100 transition-all">
                                                    {sIdx + 1}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-black truncate text-white">{song.title}</p>
                                                    <p className="text-[10px] font-bold opacity-40 truncate">{song.artist}</p>
                                                </div>
                                                <div className="text-right">
                                                    <span className="text-[9px] font-black opacity-20 whitespace-nowrap block">
                                                        {new Date(song.playedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </span>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="text-[10px] font-bold opacity-30 italic p-4 text-center">No track records found for this vibe.</p>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
