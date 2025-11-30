import React, { createContext, useContext, useState } from 'react';

export interface UserData {
  name: string;
  email: string;
  whatsapp: string;
}

export interface BlockScores {
  natural: number;
  adapted: number;
  values: number;
  psychological: number;
}

export interface DiscScores {
  D: number;
  I: number;
  S: number;
  C: number;
}

interface TestContextType {
  userData: UserData | null;
  setUserData: (data: UserData) => void;
  blockScores: BlockScores;
  setBlockScores: (scores: BlockScores) => void;
  discScores: DiscScores;
  setDiscScores: (scores: DiscScores) => void;
  answers: Record<number, number>;
  setAnswers: (answers: Record<number, number>) => void;
  clearTest: () => void;
}

const TestContext = createContext<TestContextType | undefined>(undefined);

export function TestProvider({ children }: { children: React.ReactNode }) {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [blockScores, setBlockScores] = useState<BlockScores>({
    natural: 0,
    adapted: 0,
    values: 0,
    psychological: 0
  });
  const [discScores, setDiscScores] = useState<DiscScores>({
    D: 0,
    I: 0,
    S: 0,
    C: 0
  });
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const clearTest = () => {
    setUserData(null);
    setBlockScores({ natural: 0, adapted: 0, values: 0, psychological: 0 });
    setDiscScores({ D: 0, I: 0, S: 0, C: 0 });
    setAnswers({});
  };

  return (
    <TestContext.Provider
      value={{
        userData,
        setUserData,
        blockScores,
        setBlockScores,
        discScores,
        setDiscScores,
        answers,
        setAnswers,
        clearTest
      }}
    >
      {children}
    </TestContext.Provider>
  );
}

export function useTest() {
  const context = useContext(TestContext);
  if (!context) {
    throw new Error('useTest deve ser usado dentro de TestProvider');
  }
  return context;
}
