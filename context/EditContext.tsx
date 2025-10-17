
import React, { createContext, useState, useContext, ReactNode } from 'react';

interface IEditContext {
  isEditing: boolean;
  toggleEditing: () => void;
}

const EditContext = createContext<IEditContext | undefined>(undefined);

export const EditProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isEditing, setIsEditing] = useState(false);
  const toggleEditing = () => setIsEditing(prev => !prev);

  return (
    <EditContext.Provider value={{ isEditing, toggleEditing }}>
      {children}
    </EditContext.Provider>
  );
};

export const useEditMode = () => {
  const context = useContext(EditContext);
  if (!context) {
    throw new Error('useEditMode must be used within an EditProvider');
  }
  return context;
};
