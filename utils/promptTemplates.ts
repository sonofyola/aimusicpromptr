import { MusicPromptData } from '../types';

export interface PromptTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  formData: Partial<MusicPromptData>;
}

export const promptTemplates: PromptTemplate[] = [
  {
    id: 'pop-ballad',
    name: 'Pop Ballad',
    description: 'Emotional pop ballad with piano and strings',
    category: 'Pop',
    icon: '💝',
    formData: {
      subject: 'love and heartbreak',
      genres_primary: ['Pop', 'Ballad'],
      mood: ['Romantic', 'Sad'],
      tempo_bpm: '70-80',
      energy: 'Low',
      vocal_gender: 'female',
      vocal_delivery: 'emotional',
      length: '3-4 minutes',
      key_scale: 'C Major'
    }
  },
  {
    id: 'electronic-dance',
    name: 'Electronic Dance',
    description: 'High-energy electronic dance track',
    category: 'Electronic',
    icon: '🎛️',
    formData: {
      subject: 'dancing and freedom',
      genres_primary: ['Electronic'],
      genres_electronic: ['House', 'EDM'],
      mood: ['Energetic', 'Happy'],
      tempo_bpm: '128',
      energy: 'High',
      beat: ['4/4'],
      bass: ['Deep Bass'],
      length: '4-5 minutes',
      weirdness_level: 'Slightly Unusual (20-40%)'
    }
  },
  {
    id: 'acoustic-folk',
    name: 'Acoustic Folk',
    description: 'Intimate acoustic folk song with storytelling',
    category: 'Folk',
    icon: '🎸',
    formData: {
      subject: 'life journey and memories',
      genres_primary: ['Folk', 'Acoustic'],
      mood: ['Calm', 'Nostalgic'],
      tempo_bpm: '90-100',
      energy: 'Medium',
      vocal_gender: 'male',
      vocal_delivery: 'storytelling',
      length: '3-4 minutes',
      era: '1970s'
    }
  },
  {
    id: 'hip-hop-trap',
    name: 'Hip-Hop Trap',
    description: 'Modern trap beat with heavy bass',
    category: 'Hip-Hop',
    icon: '🎤',
    formData: {
      subject: 'success and ambition',
      genres_primary: ['Hip-Hop', 'Trap'],
      mood: ['Confident', 'Dark'],
      tempo_bpm: '140',
      energy: 'High',
      beat: ['syncopated'],
      bass: ['Heavy Bass', 'Sub Bass'],
      vocal_delivery: 'rap',
      length: '3-4 minutes'
    }
  },
  {
    id: 'jazz-smooth',
    name: 'Smooth Jazz',
    description: 'Relaxing smooth jazz with saxophone',
    category: 'Jazz',
    icon: '🎷',
    formData: {
      subject: 'late night relaxation',
      genres_primary: ['Jazz', 'Smooth Jazz'],
      mood: ['Calm', 'Romantic'],
      tempo_bpm: '80-90',
      energy: 'Low',
      groove_swing: 'swing',
      era: '1980s',
      length: '4-5 minutes'
    }
  },
  {
    id: 'rock-anthem',
    name: 'Rock Anthem',
    description: 'Powerful rock anthem with driving guitars',
    category: 'Rock',
    icon: '🤘',
    formData: {
      subject: 'rebellion and freedom',
      genres_primary: ['Rock', 'Arena Rock'],
      mood: ['Energetic', 'Powerful'],
      tempo_bpm: '120-130',
      energy: 'High',
      vocal_gender: 'male',
      vocal_delivery: 'powerful',
      beat: ['4/4'],
      length: '4-5 minutes'
    }
  },
  {
    id: 'ambient-chill',
    name: 'Ambient Chill',
    description: 'Atmospheric ambient music for relaxation',
    category: 'Ambient',
    icon: '🌙',
    formData: {
      subject: 'meditation and peace',
      genres_primary: ['Ambient', 'Chillout'],
      mood: ['Calm', 'Peaceful'],
      tempo_bpm: '60-70',
      energy: 'Very Low',
      length: '5-8 minutes',
      weirdness_level: 'Moderately Weird (40-60%)'
    }
  },
  {
    id: 'country-storytelling',
    name: 'Country Storytelling',
    description: 'Traditional country song with narrative lyrics',
    category: 'Country',
    icon: '🤠',
    formData: {
      subject: 'small town life and values',
      genres_primary: ['Country', 'Folk'],
      mood: ['Nostalgic', 'Honest'],
      tempo_bpm: '100-110',
      energy: 'Medium',
      vocal_delivery: 'storytelling',
      era: '1990s',
      length: '3-4 minutes'
    }
  }
];

export function getTemplatesByCategory(category: string): PromptTemplate[] {
  return promptTemplates.filter(template => template.category === category);
}

export function getAllCategories(): string[] {
  const categories = promptTemplates.map(template => template.category);
  const uniqueCategories: string[] = [];
  
  categories.forEach(category => {
    if (!uniqueCategories.includes(category)) {
      uniqueCategories.push(category);
    }
  });
  
  return uniqueCategories.sort();
}
