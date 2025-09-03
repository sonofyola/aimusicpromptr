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
    if (!db || !user || !isSignedIn) {
      setPrompts([]);
      return;
    }
    
    setIsLoading(true);
    try {
      const userPrompts = await db.from('prompt_history').getAll();
      
      if (!userPrompts || userPrompts.length === 0) {
        setPrompts([]);
        setIsLoading(false);
        return;
      }

      const currentUserId = user.email || user.id || 'anonymous';
      
      const filteredPrompts = userPrompts
        .filter((prompt: any) => prompt.user_id === currentUserId)
        .map((prompt: any) => ({
          id: String(prompt.id),
          name: String(prompt.name),
          formData: JSON.parse(String(prompt.form_data)),
          generatedPrompt: String(prompt.generated_prompt),
          createdAt: String(prompt.created_at),
          userId: String(prompt.user_id),
        }))
        .sort((a: SavedPrompt, b: SavedPrompt) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      
      setPrompts(filteredPrompts);
    } catch (error) {
      console.error('❌ Error loading prompts:', error);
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
    console.log('💾 User info:', { userId: user?.email || user?.id, hasDb: !!db, isSignedIn });

    if (!db || !user) {
      console.error('❌ Database not available or user not signed in');
      console.error('❌ Debug info:', { 
        hasDb: !!db, 
        hasUser: !!user, 
        isSignedIn, 
        userEmail: user?.email,
        userId: user?.id 
      });
      throw new Error('Database not available or user not signed in');
    }

    // Test database connection first
    try {
      console.log('🔍 Testing database connection...');
      const testResult = await db.from('prompt_history').getAll();
      console.log('✅ Database connection test successful. Found', testResult?.length || 0, 'existing prompts');
    } catch (dbError) {
      console.error('❌ Database connection test failed:', dbError);
      throw new Error(`Database connection failed: ${dbError instanceof Error ? dbError.message : 'Unknown error'}`);
    }

    try {
      const userId = user.email || user.id || 'anonymous';
      const promptData = {
        name,
        form_data: JSON.stringify(formData),
        generated_prompt: generatedPrompt,
        created_at: new Date().toISOString(),
        user_id: userId,
      };

      console.log('💾 About to save prompt data:', { 
        name: promptData.name,
        user_id: promptData.user_id,
        created_at: promptData.created_at,
        form_data_length: promptData.form_data.length,
        generated_prompt_length: promptData.generated_prompt.length
      });

      const savedPrompt = await db.from('prompt_history').add(promptData);
      console.log('✅ Prompt saved successfully with ID:', savedPrompt?.id);
      
      if (savedPrompt) {
        const newPrompt: SavedPrompt = {
          id: String(savedPrompt.id),
          name: String(savedPrompt.name),
          formData: JSON.parse(String(savedPrompt.form_data)),
          generatedPrompt: String(savedPrompt.generated_prompt),
          createdAt: String(savedPrompt.created_at),
          userId: String(savedPrompt.user_id),
        };
        
        console.log('📝 Adding new prompt to local state:', { 
          id: newPrompt.id, 
          name: newPrompt.name,
          userId: newPrompt.userId
        });
        
        setPrompts(prev => {
          const updated = [newPrompt, ...prev];
          console.log('📝 Updated prompts state - new count:', updated.length);
          return updated;
        });
      } else {
        console.error('❌ No saved prompt returned from database');
        throw new Error('No saved prompt returned from database');
      }
    } catch (error) {
      console.error('❌ Error saving prompt:', error);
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
    if (!db || !user) {
      throw new Error('Database not available or user not signed in');
    }

    try {
      const currentUserId = user.email || user.id || 'anonymous';
      const userPrompts = prompts.filter(p => p.userId === currentUserId);
      
      for (const prompt of userPrompts) {
        await db.from('prompt_history').delete(prompt.id);
      }
      
      setPrompts([]);
    } catch (error) {
      console.error('❌ Error clearing prompts:', error);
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
