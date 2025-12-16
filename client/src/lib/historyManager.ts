export interface TestResult {
  id: string;
  formData: { name: string; email: string; age: string };
  scores: { D: number; I: number; S: number; C: number };
  psychologicalTypes: { EI: string; SN: string; TF: string; JP: string };
  values: { Realização: number; Relacionamentos: number; Criatividade: number; Segurança: number };
  intelligences: Record<string, number>;
  timestamp: string;
  date: string;
}

const HISTORY_KEY = 'discTestHistory';

export const historyManager = {
  // Salvar novo teste no histórico
  saveTest: (results: Omit<TestResult, 'id' | 'date'>) => {
    const history = historyManager.getHistory();
    const newTest: TestResult = {
      ...results,
      id: `test_${Date.now()}`,
      date: new Date().toLocaleDateString('pt-BR')
    };
    history.push(newTest);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    return newTest;
  },

  // Obter histórico completo
  getHistory: (): TestResult[] => {
    const stored = localStorage.getItem(HISTORY_KEY);
    return stored ? JSON.parse(stored) : [];
  },

  // Obter teste específico por ID
  getTestById: (id: string): TestResult | undefined => {
    const history = historyManager.getHistory();
    return history.find(test => test.id === id);
  },

  // Deletar teste do histórico
  deleteTest: (id: string) => {
    const history = historyManager.getHistory();
    const filtered = history.filter(test => test.id !== id);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(filtered));
  },

  // Obter últimos N testes
  getLatestTests: (count: number = 5): TestResult[] => {
    const history = historyManager.getHistory();
    return history.slice(-count).reverse();
  },

  // Calcular tendência de um score
  calculateTrend: (profileLetter: 'D' | 'I' | 'S' | 'C'): { trend: 'up' | 'down' | 'stable'; change: number } => {
    const history = historyManager.getHistory();
    if (history.length < 2) return { trend: 'stable', change: 0 };

    const latest = history[history.length - 1];
    const previous = history[history.length - 2];

    const latestScore = latest.scores[profileLetter];
    const previousScore = previous.scores[profileLetter];
    const change = latestScore - previousScore;

    let trend: 'up' | 'down' | 'stable' = 'stable';
    if (change > 0) trend = 'up';
    else if (change < 0) trend = 'down';

    return { trend, change };
  },

  // Obter dados para gráfico de tendência
  getTrendData: () => {
    const history = historyManager.getHistory();
    return {
      dates: history.map(t => t.date),
      D: history.map(t => t.scores.D),
      I: history.map(t => t.scores.I),
      S: history.map(t => t.scores.S),
      C: history.map(t => t.scores.C)
    };
  },

  // Comparar dois testes
  compareTests: (id1: string, id2: string) => {
    const test1 = historyManager.getTestById(id1);
    const test2 = historyManager.getTestById(id2);

    if (!test1 || !test2) return null;

    return {
      test1,
      test2,
      scoreChanges: {
        D: test2.scores.D - test1.scores.D,
        I: test2.scores.I - test1.scores.I,
        S: test2.scores.S - test1.scores.S,
        C: test2.scores.C - test1.scores.C
      }
    };
  },

  // Limpar histórico
  clearHistory: () => {
    localStorage.removeItem(HISTORY_KEY);
  }
};
