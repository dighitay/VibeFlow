
import React from 'react';

interface MoodCardProps {
  type: string;
  data: {
    label: string;
    emoji: string;
    color: string;
    gradient: string;
  };
  isSelected: boolean;
  onSelect: (type: any) => void;
}

export const MoodCard: React.FC<MoodCardProps> = ({ type, data, isSelected, onSelect }) => (
  <button
    onClick={() => onSelect(type)}
    className={`flex flex-col items-center justify-center p-4 rounded-3xl transition-all duration-300 group ${
      isSelected ? 'glass ring-2 ring-white scale-105 shadow-2xl' : 'bg-white bg-opacity-5 hover:bg-opacity-10'
    }`}
  >
    <span className="text-3xl mb-1 group-hover:scale-110 transition-transform">{data.emoji}</span>
    <span className="font-black text-[10px] tracking-widest uppercase opacity-80">{data.label}</span>
  </button>
);
