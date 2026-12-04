import React, { useEffect, useState } from 'react';
import { getMoodStats } from '../services/activityService.js';

interface StatItem {
    _id: string; // emotion/mood name
    playCount: number;
    totalSongs: number;
}

interface EmotionStatsProps {
    userEmail: string;
    accentColor: string;
}

export const EmotionStats: React.FC<EmotionStatsProps> = ({ userEmail, accentColor }) => {
    const [stats, setStats] = useState<StatItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            if (!userEmail) return;
            const data = await getMoodStats(userEmail);
            setStats(data);
            setLoading(false);
        };
        fetchStats();
    }, [userEmail]);

    if (loading) return null;
    if (stats.length === 0) return null;

    return (
        <div className="space-y-6">
            <h3 className="text-2xl font-black mb-8 tracking-tight flex items-center gap-4">
                <span>Listening Insights</span>
                <div className="h-px flex-grow bg-white/10"></div>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {stats.map((item) => (
                    <div
                        key={item._id}
                        className="bg-white/5 border border-white/10 p-6 rounded-[2rem] hover:bg-white/10 transition-all group"
                    >
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-sm font-black uppercase tracking-widest opacity-40 group-hover:opacity-100 transition-opacity">
                                {item._id}
                            </span>
                            <div
                                className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-black"
                                style={{ backgroundColor: `${accentColor}22`, color: accentColor }}
                            >
                                {((item.totalSongs / stats.reduce((acc, curr) => acc + curr.totalSongs, 0)) * 100).toFixed(0)}%
                            </div>
                        </div>

                        <div className="flex items-end gap-2">
                            <span className="text-4xl font-black tracking-tighter" style={{ color: accentColor }}>
                                {item.totalSongs}
                            </span>
                            <span className="text-[10px] font-bold opacity-30 uppercase tracking-widest pb-2">
                                Tracks Played
                            </span>
                        </div>

                        <div className="mt-4 h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <div
                                className="h-full transition-all duration-1000"
                                style={{
                                    width: `${(item.totalSongs / Math.max(...stats.map(s => s.totalSongs))) * 100}%`,
                                    backgroundColor: accentColor,
                                    boxShadow: `0 0 10px ${accentColor}`
                                }}
                            />
                        </div>

                        <p className="mt-4 text-[10px] font-bold opacity-30 uppercase tracking-widest">
                            {item.playCount} Sessions Recorded
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};
