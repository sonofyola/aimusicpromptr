import { generateText } from 'ai';
import { createOpenAI } from '@ai-sdk/openai';
import { MusicPromptData } from '../types';

const customProvider = createOpenAI({
  compatibility: 'strict',
  baseURL: process.env.EXPO_PUBLIC_KIKI_BASE_URL,
  apiKey: process.env.EXPO_PUBLIC_KIKI_API_KEY
});

export interface PromptAnalysis {
  overallScore: number;
  scores: {
    specificity: number;
    creativity: number;
    clarity: number;
    completeness: number;
  };
  suggestions: string[];
  strengths: string[];
  improvements: string[];
}

export interface SmartSuggestion {
  field: keyof MusicPromptData;
  suggestions: string[];
  reason: string;
}

// Analyze prompt quality using AI
export async function analyzePromptQuality(formData: MusicPromptData): Promise<PromptAnalysis> {
  try {
    const promptContent = JSON.stringify(formData, null, 2);
    
    const response = await generateText({
      model: customProvider('gpt-4o'),
      messages: [
        {
          role: 'system',
          content: `You are an expert AI music prompt analyzer. Analyze music generation prompts and provide detailed feedback.

Rate each aspect from 1-10:
- Specificity: How detailed and specific are the musical elements?
- Creativity: How unique and creative is the concept?
- Clarity: How clear and well-structured is the prompt?
- Completeness: How complete is the musical description?

Provide practical suggestions for improvement and highlight strengths.

Respond in this exact JSON format:
{
  "overallScore": number,
  "scores": {
    "specificity": number,
    "creativity": number,
    "clarity": number,
    "completeness": number
  },
  "suggestions": ["suggestion1", "suggestion2", "suggestion3"],
  "strengths": ["strength1", "strength2"],
  "improvements": ["improvement1", "improvement2"]
}`
        },
        {
          role: 'user',
          content: `Analyze this music prompt data: ${promptContent}`
        }
      ]
    });

    const analysis = JSON.parse(response.text);
    return analysis;
  } catch (error) {
    console.error('Error analyzing prompt:', error);
    // Return fallback analysis
    return {
      overallScore: 7,
      scores: {
        specificity: 7,
        creativity: 7,
        clarity: 7,
        completeness: 7
      },
      suggestions: [
        'Add more specific genre details',
        'Include tempo and key information',
        'Describe the desired mood more precisely'
      ],
      strengths: ['Good basic structure'],
      improvements: ['Add more musical details', 'Be more specific about instruments']
    };
  }
}

// Generate smart suggestions using AI
export async function generateSmartSuggestions(formData: MusicPromptData): Promise<SmartSuggestion[]> {
  try {
    const promptContent = JSON.stringify(formData, null, 2);
    
    const response = await generateText({
      model: customProvider('gpt-4o'),
      messages: [
        {
          role: 'system',
          content: `You are an AI music expert. Based on the current form data, suggest improvements for empty or weak fields.

Available fields:
- subject: Theme or concept
- genres_primary: Main genres (array)
- mood: Emotional tone (array)
- tempo_bpm: Beats per minute
- energy: Energy level
- bass: Bass style (array)
- length: Track duration
- weirdness_level: Experimental level
- general_freeform: Additional details

Provide 3-5 smart suggestions with reasons. Focus on fields that are empty or could be enhanced.

Respond in this exact JSON format:
[
  {
    "field": "fieldName",
    "suggestions": ["suggestion1", "suggestion2", "suggestion3"],
    "reason": "Why this would improve the prompt"
  }
]`
        },
        {
          role: 'user',
          content: `Generate smart suggestions for this music prompt: ${promptContent}`
        }
      ]
    });

    const suggestions = JSON.parse(response.text);
    return suggestions;
  } catch (error) {
    console.error('Error generating smart suggestions:', error);
    // Return fallback suggestions
    return [
      {
        field: 'mood',
        suggestions: ['Energetic', 'Melancholic', 'Uplifting'],
        reason: 'Adding mood helps define the emotional character of your track'
      },
      {
        field: 'tempo_bpm',
        suggestions: ['120 BPM', '128 BPM', '140 BPM'],
        reason: 'Specific tempo gives AI better guidance for rhythm and energy'
      }
    ];
  }
}

// Quick quality check without AI (for instant feedback)
export function quickQualityCheck(formData: MusicPromptData): { score: number; issues: string[] } {
  let score = 0;
  const issues: string[] = [];
  const maxScore = 100;

  // Check completeness (40 points)
  const filledFields = Object.values(formData).filter(value => {
    if (Array.isArray(value)) return value.length > 0;
    return value && value.trim() !== '';
  }).length;
  
  const totalFields = Object.keys(formData).length;
  score += (filledFields / totalFields) * 40;

  if (filledFields < totalFields * 0.3) {
    issues.push('Fill in more fields for better results');
  }

  // Check genre specificity (20 points)
  if (formData.genres_primary.length > 0) {
    score += 20;
  } else {
    issues.push('Add at least one primary genre');
  }

  // Check mood definition (15 points)
  if (formData.mood.length > 0) {
    score += 15;
  } else {
    issues.push('Define the mood for better emotional direction');
  }

  // Check tempo specification (10 points)
  if (formData.tempo_bpm) {
    score += 10;
  } else {
    issues.push('Specify tempo (BPM) for rhythm guidance');
  }

  // Check creative elements (15 points)
  if (formData.subject || formData.general_freeform) {
    score += 15;
  } else {
    issues.push('Add creative theme or freeform description');
  }

  return {
    score: Math.round(score),
    issues: issues.slice(0, 3) // Limit to top 3 issues
  };
}