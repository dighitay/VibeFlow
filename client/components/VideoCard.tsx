import React, { useEffect, useRef, useState } from "react";

declare global {
    interface Window {
        YT: any;
        onYouTubeIframeAPIReady: () => void;
    }
}

interface VideoCardProps {
    videoId: string;
    onPlay: (id: string) => void;
    playingVideoId: string | null;
    isFavorite?: boolean;
    onToggleFavorite?: (e: React.MouseEvent) => void;
}

export const VideoCard = ({ videoId, onPlay, playingVideoId, isFavorite, onToggleFavorite }: VideoCardProps) => {
    const [isAvailable, setIsAvailable] = useState(true);
    const containerRef = useRef<HTMLDivElement>(null);
    const playerRef = useRef<any>(null);

    useEffect(() => {
        if (playingVideoId !== videoId && playerRef.current && typeof playerRef.current.pauseVideo === 'function') {
            playerRef.current.pauseVideo();
        }
    }, [playingVideoId, videoId]);

    useEffect(() => {
        // Check if YT API is ready
        if (!window.YT || !window.YT.Player) {
            const timer = setInterval(() => {
                if (window.YT && window.YT.Player) {
                    clearInterval(timer);
                    initPlayer();
                }
            }, 100);
            return () => clearInterval(timer);
        } else {
            initPlayer();
        }

        return () => {
            if (playerRef.current && playerRef.current.destroy) {
                try {
                    playerRef.current.destroy();
                } catch (e) {
                    console.error("Error destroying YT player", e);
                }
            }
        };
    }, [videoId]);

    const initPlayer = () => {
        if (!containerRef.current) return;

        try {
            playerRef.current = new window.YT.Player(containerRef.current, {
                height: '100%',
                width: '100%',
                videoId: videoId,
                events: {
                    'onStateChange': onPlayerStateChange,
                    'onError': onPlayerError,
                },
                playerVars: {
                    'playsinline': 1,
                    'autoplay': 0,
                    'controls': 1,
                    'modestbranding': 1,
                    'rel': 0
                }
            });
        } catch (e) {
            console.error("Error initializing YT player", e);
        }
    };

    const onPlayerStateChange = (event: any) => {
        // YT.PlayerState.PLAYING = 1
        if (event.data === 1) {
            onPlay(videoId);
        }
    };

    const onPlayerError = (event: any) => {
        console.log(`Video ${videoId} error code: ${event.data}`);
        if ([2, 5, 100, 101, 150].includes(event.data)) {
            setIsAvailable(false);
        }
    };

    if (!isAvailable) return null;

    return (
        <div className="aspect-video rounded-[2rem] overflow-hidden shadow-2xl border border-white/10 group relative bg-black">
            <div className="w-full h-full">
                <div ref={containerRef} className="w-full h-full" />
            </div>

            {/* Favorite Button Overlay */}
            <div className="absolute top-4 right-4 z-50 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <button
                    onClick={onToggleFavorite}
                    className={`w-12 h-12 rounded-full backdrop-blur-md flex items-center justify-center transition-all hover:scale-110 active:scale-90 ${isFavorite
                            ? 'bg-red-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.4)]'
                            : 'bg-black/40 text-white/60 hover:text-white border border-white/10'
                        }`}
                >
                    <svg
                        width="20"
                        height="20"
                        fill={isFavorite ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth="2.5"
                        viewBox="0 0 24 24"
                    >
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                </button>
            </div>
        </div>
    );
};
