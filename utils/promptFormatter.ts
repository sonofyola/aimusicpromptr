import { MusicPromptData } from '../types';

interface GenreDetails {
  characteristics: string[];
  typicalBPM: string;
  commonInstruments: string[];
  productionNotes: string[];
}

interface MoodDetails {
  atmosphere: string;
  emotionalTone: string;
  energyLevel: string;
  musicalElements: string[];
}

const genreDatabase: Record<string, GenreDetails> = {
  'Electronic': {
    characteristics: ['synthesized sounds', 'digital production', 'programmed beats', 'electronic textures'],
    typicalBPM: '120-140 BPM',
    commonInstruments: ['synthesizers', 'drum machines', 'samplers', 'digital effects'],
    productionNotes: ['crisp digital clarity', 'wide stereo field', 'precise timing', 'layered synthesis']
  },
  'Rock': {
    characteristics: ['guitar-driven', 'strong rhythm section', 'powerful dynamics', 'organic energy'],
    typicalBPM: '120-160 BPM',
    commonInstruments: ['electric guitar', 'bass guitar', 'drums', 'vocals'],
    productionNotes: ['punchy drums', 'guitar presence', 'dynamic range', 'live energy feel']
  },
  'Pop': {
    characteristics: ['catchy melodies', 'accessible structure', 'polished production', 'mainstream appeal'],
    typicalBPM: '100-130 BPM',
    commonInstruments: ['vocals', 'guitar', 'piano', 'drums', 'bass'],
    productionNotes: ['radio-ready mix', 'clear vocals', 'balanced frequency spectrum', 'commercial polish']
  },
  'Hip-Hop': {
    characteristics: ['rhythmic vocals', 'strong beat emphasis', 'sampling culture', 'urban aesthetics'],
    typicalBPM: '70-140 BPM',
    commonInstruments: ['drums', '808 bass', 'samples', 'vocals', 'synthesizers'],
    productionNotes: ['punchy drums', 'sub-bass presence', 'vocal clarity', 'rhythmic precision']
  },
  'Jazz': {
    characteristics: ['improvisation', 'complex harmonies', 'swing rhythms', 'instrumental virtuosity'],
    typicalBPM: '60-200 BPM',
    commonInstruments: ['piano', 'upright bass', 'drums', 'horns', 'guitar'],
    productionNotes: ['natural acoustics', 'instrument separation', 'dynamic expression', 'room ambience']
  },
  'Classical': {
    characteristics: ['orchestral arrangements', 'formal structures', 'acoustic instruments', 'dynamic expression'],
    typicalBPM: '60-180 BPM',
    commonInstruments: ['strings', 'woodwinds', 'brass', 'percussion', 'piano'],
    productionNotes: ['natural reverb', 'orchestral balance', 'dynamic range', 'spatial positioning']
  },
  'Ambient': {
    characteristics: ['atmospheric textures', 'minimal structure', 'immersive soundscapes', 'meditative quality'],
    typicalBPM: '60-100 BPM',
    commonInstruments: ['synthesizers', 'field recordings', 'processed instruments', 'effects'],
    productionNotes: ['spacious reverb', 'subtle evolution', 'textural layers', 'immersive stereo field']
  }
};

const moodDatabase: Record<string, MoodDetails> = {
  'Happy': {
    atmosphere: 'bright and uplifting',
    emotionalTone: 'joyful and optimistic',
    energyLevel: 'positive and energetic',
    musicalElements: ['major keys', 'upward melodic movement', 'bright timbres', 'rhythmic drive']
  },
  'Sad': {
    atmosphere: 'melancholic and introspective',
    emotionalTone: 'sorrowful and contemplative',
    energyLevel: 'subdued and reflective',
    musicalElements: ['minor keys', 'descending melodies', 'slower tempos', 'emotional expression']
  },
  'Energetic': {
    atmosphere: 'dynamic and powerful',
    emotionalTone: 'exciting and motivating',
    energyLevel: 'high-intensity and driving',
    musicalElements: ['fast tempos', 'strong rhythms', 'powerful dynamics', 'forward momentum']
  },
  'Calm': {
    atmosphere: 'peaceful and serene',
    emotionalTone: 'tranquil and soothing',
    energyLevel: 'relaxed and gentle',
    musicalElements: ['slow tempos', 'soft dynamics', 'flowing melodies', 'minimal percussion']
  },
  'Dark': {
    atmosphere: 'mysterious and brooding',
    emotionalTone: 'ominous and intense',
    energyLevel: 'heavy and dramatic',
    musicalElements: ['minor keys', 'low frequencies', 'dissonant harmonies', 'dramatic contrasts']
  },
  'Romantic': {
    atmosphere: 'intimate and passionate',
    emotionalTone: 'loving and tender',
    energyLevel: 'warm and embracing',
    musicalElements: ['lush harmonies', 'expressive melodies', 'gentle rhythms', 'rich textures']
  }
};

function getGenreDetails(genre: string): GenreDetails {
  return genreDatabase[genre] || {
    characteristics: ['unique musical elements'],
    typicalBPM: 'moderate tempo',
    commonInstruments: ['various instruments'],
    productionNotes: ['professional production quality']
  };
}

function getMoodDetails(mood: string): MoodDetails {
  return moodDatabase[mood] || {
    atmosphere: 'distinctive atmosphere',
    emotionalTone: 'expressive emotional content',
    energyLevel: 'appropriate energy level',
    musicalElements: ['fitting musical elements']
  };
}

export function formatPrompt(formData: MusicPromptData): string {
  const promptParts: string[] = [];
  
  // Start with genre foundation
  if (formData.genres_primary.length > 0) {
    const primaryGenre = formData.genres_primary[0];
    promptParts.push(`Create a ${primaryGenre.toLowerCase()} track`);
    
    if (formData.genres_primary.length > 1) {
      const additionalGenres = formData.genres_primary.slice(1).join(', ');
      promptParts.push(`with ${additionalGenres.toLowerCase()} influences`);
    }
    
    if (formData.genres_electronic.length > 0) {
      const electronicGenres = formData.genres_electronic.join(', ');
      promptParts.push(`incorporating ${electronicGenres.toLowerCase()} elements`);
    }
  } else if (formData.genres_electronic.length > 0) {
    const electronicGenres = formData.genres_electronic.join(', ');
    promptParts.push(`Create an electronic track with ${electronicGenres.toLowerCase()} style`);
  } else {
    promptParts.push('Create a musical track');
  }
  
  // Add subject/theme
  if (formData.subject) {
    promptParts.push(`centered around ${formData.subject.toLowerCase()}`);
  }
  
  // Add mood
  if (formData.mood.length > 0) {
    const moods = formData.mood.join(', ');
    promptParts.push(`with a ${moods.toLowerCase()} mood`);
  }
  
  // Add energy
  if (formData.energy) {
    promptParts.push(`and ${formData.energy.toLowerCase()} energy`);
  }
  
  // Add tempo
  if (formData.tempo_bpm) {
    promptParts.push(`at ${formData.tempo_bpm} tempo`);
  }
  
  // Add key/scale
  if (formData.key_scale) {
    promptParts.push(`in ${formData.key_scale}`);
  }
  
  // Add length
  if (formData.length) {
    promptParts.push(`lasting ${formData.length.toLowerCase()}`);
  }
  
  // Add beat style
  if (formData.beat.length > 0) {
    const beats = formData.beat.join(', ');
    promptParts.push(`with ${beats} rhythm`);
  }
  
  // Add bass
  if (formData.bass.length > 0) {
    const bassStyles = formData.bass.join(', ');
    promptParts.push(`featuring ${bassStyles.toLowerCase()} bass`);
  }
  
  // Add groove/swing
  if (formData.groove_swing) {
    promptParts.push(`with ${formData.groove_swing} groove`);
  }
  
  // Add vocals
  if (formData.vocal_gender || formData.vocal_delivery) {
    let vocalDesc = '';
    if (formData.vocal_gender) {
      vocalDesc += formData.vocal_gender;
    }
    if (formData.vocal_delivery) {
      vocalDesc += (vocalDesc ? ' ' : '') + formData.vocal_delivery;
    }
    promptParts.push(`with ${vocalDesc.toLowerCase()} vocals`);
  }
  
  // Add era
  if (formData.era) {
    promptParts.push(`in ${formData.era} style`);
  }
  
  // Add weirdness level
  if (formData.weirdness_level) {
    promptParts.push(`with ${formData.weirdness_level.toLowerCase()} experimental elements`);
  }
  
  // Add master notes
  if (formData.master_notes) {
    promptParts.push(`including ${formData.master_notes}`);
  }
  
  // Add general freeform instructions
  if (formData.general_freeform) {
    promptParts.push(`while incorporating ${formData.general_freeform}`);
  }
  
  // Add quality directive
  promptParts.push('Ensure professional audio quality with clear mix, balanced frequencies, authentic instrument sounds, and engaging musical flow throughout.');
  
  // Join all parts into one paragraph
  let finalPrompt = promptParts.join(' ');
  
  // Clean up spacing and flow
  finalPrompt = finalPrompt.replace(/\s+/g, ' ').trim();
  
  // If no meaningful content, return guidance
  if (promptParts.length <= 2) {
    return 'Please fill in the form fields above to generate a detailed music prompt. The more information you provide, the better your AI music results will be.';
  }
  
  return finalPrompt;
}
