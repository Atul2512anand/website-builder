
import { PromptHistory } from '../types';

const KEYS = {
  API_KEY: 'fluxo_api_key',
  HISTORY: 'fluxo_prompt_history',
  THEME: 'fluxo_theme',
  LANG: 'fluxo_lang'
};

export const storage = {
  getApiKey: () => localStorage.getItem(KEYS.API_KEY) || '',
  setApiKey: (key: string) => localStorage.setItem(KEYS.API_KEY, key),
  
  getHistory: (): PromptHistory[] => {
    const data = localStorage.getItem(KEYS.HISTORY);
    return data ? JSON.parse(data) : [];
  },
  setHistory: (history: PromptHistory[]) => localStorage.setItem(KEYS.HISTORY, JSON.stringify(history)),
  addHistory: (item: PromptHistory) => {
    const history = storage.getHistory();
    storage.setHistory([item, ...history].slice(0, 50)); // Keep last 50
  },

  getTheme: () => localStorage.getItem(KEYS.THEME) || 'light',
  setTheme: (theme: string) => localStorage.setItem(KEYS.THEME, theme),

  getLang: () => localStorage.getItem(KEYS.LANG) || 'en',
  setLang: (lang: string) => localStorage.setItem(KEYS.LANG, lang),

  clearAll: () => {
    Object.values(KEYS).forEach(k => localStorage.removeItem(k));
  }
};
