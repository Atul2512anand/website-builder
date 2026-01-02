
export interface WebsiteCode {
  html: string;
  css: string;
  js: string;
}

export interface PromptHistory {
  id: string;
  prompt: string;
  timestamp: number;
  code: WebsiteCode;
  imageUrl?: string;
  model: string;
}

export enum AppView {
  GENERATOR = 'GENERATOR',
  EDITOR = 'EDITOR'
}

export enum Language {
  EN = 'en',
  ID = 'id'
}

export interface TranslationStrings {
  title: string;
  subtitle: string;
  apiKeyLabel: string;
  apiKeyPlaceholder: string;
  promptPlaceholder: string;
  generateBtn: string;
  historyTitle: string;
  noHistory: string;
  resetData: string;
  editLast: string;
  darkTheme: string;
  lightTheme: string;
  settings: string;
  modelLabel: string;
  tempLabel: string;
  copyBtn: string;
  exportHtml: string;
  exportZip: string;
  previewBtn: string;
  continueEdit: string;
  backToPrompt: string;
  saveLocal: string;
  aiImprovePlaceholder: string;
  aiImproveBtn: string;
}
