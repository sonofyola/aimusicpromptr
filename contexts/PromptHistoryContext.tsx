import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useBasic } from '@basictech/expo';
import { MusicPromptData, SavedPrompt } from '../types';

interface PromptHistoryContextType {
  prompts: SavedPrompt[];
  savePrompt: (name: string, formData: MusicPromptData, generatedPrompt: string) => Promise<void>;
  deletePrompt: (id: string) => Promise<void>;
  clearHistory: () => Promise<void>;
  loadPrompts: () => Promise<void>;
  isLoading: boolean;
}

const PromptHistoryContext = createContext<PromptHistoryContextType | undefined>(undefined);

export function PromptHistoryProvider({ children }: { children: React.ReactNode }) {
  const [prompts, setPrompts] = useState<SavedPrompt[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { db, user, isSignedIn } = useBasic();

  // Debug prompts state changes
  React.useEffect(() => {
    console.log('🔄 Prompts state changed:', {
      count: prompts.length,
      promptNames: prompts.map(p => p.name)
    });
  }, [prompts]);

  const loadPrompts = useCallback(async () => {
    console.log('🔄 Loading prompts...', { 
      hasDb: !!db, 
      hasUser: !!user, 
      isSignedIn,
      userId: user?.id || user?.email 
    });

    if (!db || !user || !isSignedIn) {
      console.log('❌ No database, user, or not signed in');
      setPrompts([]);
      return;
    }
    
    setIsLoading(true);
    try {
      const userPrompts = await db.from('prompt_history').getAll();
      console.log('📊 Raw prompts from database:', userPrompts?.length || 0);
      
      if (!userPrompts || userPrompts.length === 0) {
        console.log('📭 No prompts found in database');
        setPrompts([]);
        setIsLoading(false);
        return;
      }

      // Get all possible user identifiers for this user
      const currentUserId = user.id || user.email || 'anonymous';
      const userEmail = user.email;
      const possibleUserIds = [currentUserId];
      
      // Add email to possible IDs if it's different from current ID
      if (userEmail && userEmail !== currentUserId) {
        possibleUserIds.push(userEmail);
      }
      
      console.log('🔍 Looking for prompts with user IDs:', possibleUserIds);

      // Filter prompts for current user using any of the possible IDs
      const filteredPrompts = userPrompts
        .filter((prompt: any) => {
          const promptUserId = prompt.user_id;
          const matches = possibleUserIds.includes(promptUserId);
          console.log('🔍 Filtering prompt:', { 
            promptName: prompt.name,
            promptUserId, 
            possibleUserIds, 
            matches 
          });
          return matches;
        })
        .map((prompt: any) => {
          try {
            const parsed = {
              id: String(prompt.id),
              name: String(prompt.name),
              formData: JSON.parse(String(prompt.form_data)),
              generatedPrompt: String(prompt.generated_prompt),
              createdAt: String(prompt.created_at),
              userId: String(prompt.user_id),
            };
            console.log('✅ Successfully parsed prompt:', parsed.name);
            return parsed;
          } catch (parseError) {
            console.error('❌ Error parsing prompt data:', parseError);
            return null;
          }
        })
        .filter(Boolean) // Remove null entries
        .sort((a: SavedPrompt, b: SavedPrompt) => {
          // Custom date parsing to handle MM-DD-YY format
          const parseDate = (dateStr: string): Date => {
            try {
              const date = new Date(dateStr);
              // Check if the year is less than 2000, likely a parsing issue
              if (date.getFullYear() < 2000) {
                // Try to parse as MM-DD-YY format and assume 20XX
                const parts = dateStr.split('-');
                if (parts.length === 3) {
                  const [month, day, year] = parts;
                  const fullYear = parseInt(year) < 50 ? `20${year}` : `19${year}`;
                  return new Date(`${month}/${day}/${fullYear}`);
                }
              }
              return date;
            } catch (error) {
              console.error('Error parsing date:', dateStr, error);
              return new Date(0); // Fallback to epoch
            }
          };
          
          return parseDate(b.createdAt).getTime() - parseDate(a.createdAt).getTime();
        });
      
      console.log('✅ Filtered prompts for user:', filteredPrompts.length);
      console.log('📋 Filtered prompts data:', filteredPrompts.map(p => ({
        id: p.id,
        name: p.name,
        hasFormData: !!p.formData,
        hasGeneratedPrompt: !!p.generatedPrompt
      })));
      setPrompts(filteredPrompts);
      console.log('🔄 State updated with prompts:', filteredPrompts.length);
    } catch (error) {
      console.error('❌ Error loading prompts from database:', error);
      setPrompts([]);
    } finally {
      setIsLoading(false);
    }
  }, [db, user, isSignedIn]);

  useEffect(() => {
    console.log('🔄 PromptHistoryProvider effect triggered', { 
      isSignedIn, 
      hasDb: !!db, 
      hasUser: !!user 
    });

    if (isSignedIn && db && user) {
      loadPrompts().catch(error => {
        console.error('❌ Failed to load prompts:', error);
        setPrompts([]);
        setIsLoading(false);
      });
    } else {
      console.log('🚫 Not loading prompts - missing requirements');
      setPrompts([]);
      setIsLoading(false);
    }
  }, [isSignedIn, db, user, loadPrompts]);

  const savePrompt = async (name: string, formData: MusicPromptData, generatedPrompt: string) => {
    console.log('💾 Saving prompt:', { name, hasFormData: !!formData, hasPrompt: !!generatedPrompt });
    console.log('💾 User info:', { userId: user?.id || user?.email, hasDb: !!db, isSignedIn });

    if (!db || !user) {
      console.error('❌ Database not available or user not signed in', { hasDb: !!db, hasUser: !!user });
      throw new Error('Database not available or user not signed in');
    }

    try {
      // Use email as primary identifier for consistency
      const userId = user.email || user.id || 'anonymous';
      const now = new Date();
      const promptData = {
        name,
        form_data: JSON.stringify(formData),
        generated_prompt: generatedPrompt,
        created_at: now.toISOString(), // Use ISO string format for consistency
        user_id: userId,
      };

      console.log('💾 Saving prompt data with date:', { 
        ...promptData, 
        form_data: '[JSON]',
        created_at: promptData.created_at 
      });

      const savedPrompt = await db.from('prompt_history').add(promptData);
      console.log('✅ Prompt saved successfully:', savedPrompt?.id);
      
      if (savedPrompt) {
        try {
          const newPrompt: SavedPrompt = {
            id: String(savedPrompt.id),
            name: String(savedPrompt.name),
            formData: JSON.parse(String(savedPrompt.form_data)),
            generatedPrompt: String(savedPrompt.generated_prompt),
            createdAt: String(savedPrompt.created_at),
            userId: String(savedPrompt.user_id),
          };
          
          console.log('📅 New prompt created with date:', newPrompt.createdAt);
          
          setPrompts(prev => {
            console.log('📝 Adding prompt to local state. Previous count:', prev.length);
            const newPrompts = [newPrompt, ...prev];
            console.log('📝 New prompts count:', newPrompts.length);
            return newPrompts;
          });
        } catch (parseError) {
          console.error('❌ Error parsing saved prompt:', parseError);
          // Reload prompts to ensure consistency
          await loadPrompts();
        }
      } else {
        console.error('❌ No saved prompt returned from database');
        throw new Error('Failed to save prompt - no data returned');
      }
    } catch (error) {
      console.error('❌ Error saving prompt to database:', error);
      throw error;
    }
  };

  const deletePrompt = async (id: string) => {
    console.log('🗑️ Deleting prompt:', id);

    if (!db) {
      throw new Error('Database not available');
    }

    try {
      await db.from('prompt_history').delete(id);
      setPrompts(prev => {
        const filtered = prev.filter(p => p.id !== id);
        console.log('✅ Prompt deleted. Remaining count:', filtered.length);
        return filtered;
      });
    } catch (error) {
      console.error('❌ Error deleting prompt from database:', error);
      throw error;
    }
  };

  const clearHistory = async () => {
    console.log('🧹 Clearing all prompts for user');

    if (!db || !user) {
      throw new Error('Database not available or user not signed in');
    }

    try {
      // Get all possible user identifiers for this user
      const currentUserId = user.email || user.id || 'anonymous';
      const userEmail = user.email;
      const possibleUserIds = [currentUserId];
      
      // Add email to possible IDs if it's different from current ID
      if (userEmail && userEmail !== currentUserId) {
        possibleUserIds.push(userEmail);
      }
      
      // Get all user prompts and delete them
      const userPrompts = prompts.filter(p => possibleUserIds.includes(p.userId));
      console.log('🧹 Deleting', userPrompts.length, 'prompts');
      
      for (const prompt of userPrompts) {
        try {
          await db.from('prompt_history').delete(prompt.id);
        } catch (deleteError) {
          console.error('❌ Error deleting individual prompt:', deleteError);
          // Continue with other deletions
        }
      }
      
      setPrompts([]);
      console.log('✅ All prompts cleared');
    } catch (error) {
      console.error('❌ Error clearing prompts from database:', error);
      throw error;
    }
  };

  return (
    <PromptHistoryContext.Provider value={{
      prompts,
      savePrompt,
      deletePrompt,
      clearHistory,
      loadPrompts,
      isLoading,
    }}>
      {children}
    </PromptHistoryContext.Provider>
  );
}

export function usePromptHistory() {
  const context = useContext(PromptHistoryContext);
  if (context === undefined) {
    throw new Error('usePromptHistory must be used within a PromptHistoryProvider');
  }
  return context;
}
