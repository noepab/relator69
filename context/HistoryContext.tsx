import React, { createContext, useContext, ReactNode, useState, useCallback, useEffect } from 'react';
import { initialContent } from '../content';
import { IContent } from '../types';

interface IHistoryContext {
  content: IContent | null;
  isLoading: boolean;
  updateContent: (path: string, value: any) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

const HistoryContext = createContext<IHistoryContext | undefined>(undefined);

export const HistoryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<IContent | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [history, setHistory] = useState<IContent[]>([]);
  const [redoStack, setRedoStack] = useState<IContent[]>([]);

  useEffect(() => {
    // Simulate initial content fetch
    setTimeout(() => {
        setContent(initialContent);
        setHistory([]);
        setRedoStack([]);
        setIsLoading(false);
    }, 1000);
  }, []);

  const updateContent = useCallback((path: string, value: any) => {
    setContent(prevContent => {
        if (!prevContent) return null;
        setHistory(prevHistory => [...prevHistory, prevContent]);
        setRedoStack([]);

        const newContent = JSON.parse(JSON.stringify(prevContent));
        const keys = path.split('.');
        
        let current = newContent;
        for (let i = 0; i < keys.length - 1; i++) {
            current = current[keys[i]];
            if (typeof current !== 'object' || current === null) {
                console.error(`Invalid path for content update: ${path}`);
                return prevContent; 
            }
        }
        current[keys[keys.length - 1]] = value;
        return newContent;
    });
  }, []);

  const undo = useCallback(() => {
    if (history.length === 0 || !content) return;

    setHistory(prevHistory => {
        const lastState = prevHistory[prevHistory.length - 1];
        setRedoStack(prevRedo => [content, ...prevRedo]);
        setContent(lastState);
        return prevHistory.slice(0, prevHistory.length - 1);
    });
  }, [content, history]);

  const redo = useCallback(() => {
    if (redoStack.length === 0 || !content) return;
    
    const nextState = redoStack[0];
    const newRedoStack = redoStack.slice(1);

    setHistory(prevHistory => [...prevHistory, content]);
    setContent(nextState);
    setRedoStack(newRedoStack);

  }, [content, redoStack]);


  const value = {
    content,
    isLoading,
    updateContent,
    undo,
    redo,
    canUndo: history.length > 0,
    canRedo: redoStack.length > 0,
  };

  return (
    <HistoryContext.Provider value={value}>
      {children}
    </HistoryContext.Provider>
  );
};

export const useHistory = () => {
  const context = useContext(HistoryContext);
  if (context === undefined) {
    throw new Error('useHistory must be used within a HistoryProvider');
  }
  return context;
};
