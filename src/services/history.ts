// A simple service for persisting haiku history using browser localStorage.

const HISTORY_KEY = 'haikuHistory';
const HISTORY_LIMIT = 5;

function getHistory(): string[] {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const historyJson = localStorage.getItem(HISTORY_KEY);
    if (historyJson) {
      const history = JSON.parse(historyJson);
      if (Array.isArray(history)) {
        return history;
      }
    }
  } catch (error) {
    console.error('Failed to parse haiku history from localStorage', error);
  }
  return [];
}

function addHaikuToHistory(haiku: string): string[] {
  if (typeof window === 'undefined') {
    return [];
  }
  const currentHistory = getHistory();
  if (currentHistory.includes(haiku)) {
    return currentHistory;
  }

  const newHistory = [haiku, ...currentHistory].slice(0, HISTORY_LIMIT);

  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
  } catch (error) {
    console.error('Failed to save haiku history to localStorage', error);
  }

  return newHistory;
}

function removeHaikuFromHistory(haiku: string): string[] {
  if (typeof window === 'undefined') {
    return [];
  }
  const currentHistory = getHistory();
  const newHistory = currentHistory.filter((item) => item !== haiku);

  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
  } catch (error) {
    console.error('Failed to save haiku history to localStorage', error);
  }
  return newHistory;
}

export const historyService = {
  getHistory,
  addHaikuToHistory,
  removeHaikuFromHistory,
};
