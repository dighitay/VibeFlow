
export enum MoodType {
  Happy = 'Happy',
  Sad = 'Sad',
  Relaxed = 'Relaxed',
  Energetic = 'Energetic',
  Romantic = 'Romantic',
  Focused = 'Focused'
}

export type Language = 
  | 'Global' 
  | 'Hindi' 
  | 'English' 
  | 'Punjabi' 
  | 'Tamil' 
  | 'Telugu' 
  | 'Bengali' 
  | 'Marathi' 
  | 'Gujarati' 
  | 'Malayalam' 
  | 'Kannada' 
  | 'Odia' 
  | 'Assamese' 
  | 'Urdu' 
  | 'Bhojpuri'
  | 'Spanish';

export interface Song {
  id: string;
  title: string;
  artist: string;
  url: string;
  cover: string;
  source: 'jamendo' | 'spotify' | 'archive';
  mood?: MoodType;
  lyrics?: string;
}

export interface MoodData {
  type: MoodType;
  label: string;
  emoji: string;
  color: string;
  gradient: string;
  playlist: Song[];
  description: string;
}
