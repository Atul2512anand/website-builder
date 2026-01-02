
import { TranslationStrings, Language } from './types';

export const MODELS = [
  { value: 'gemini-3-flash-preview', label: 'Gemini 3 Flash (Fast)' },
  { value: 'gemini-3-pro-preview', label: 'Gemini 3 Pro (Powerful)' },
];

export const TRANSLATIONS: Record<Language, TranslationStrings> = {
  [Language.EN]: {
    title: 'Fluxo AI',
    subtitle: 'Static Website Generator',
    apiKeyLabel: 'Gemini API Key',
    apiKeyPlaceholder: 'Enter your API key...',
    promptPlaceholder: 'Describe your website (e.g., "A modern landing page for a coffee shop with a menu and contact form")...',
    generateBtn: 'Generate Website',
    historyTitle: 'Recent Projects',
    noHistory: 'No projects yet.',
    resetData: 'Clear All Data',
    editLast: 'Edit Last Prompt',
    darkTheme: 'Dark Mode',
    lightTheme: 'Light Mode',
    settings: 'Configuration',
    modelLabel: 'Model Selection',
    tempLabel: 'Creativity (Temperature)',
    copyBtn: 'Copy',
    exportHtml: 'Export Single HTML',
    exportZip: 'Export ZIP',
    previewBtn: 'Open Live Preview',
    continueEdit: 'Continue Editing',
    backToPrompt: 'Back to Setup',
    saveLocal: 'Save Locally',
    aiImprovePlaceholder: 'Ask AI to change something...',
    aiImproveBtn: 'Apply AI Edit'
  },
  [Language.ID]: {
    title: 'Fluxo AI',
    subtitle: 'Generator Situs Statis',
    apiKeyLabel: 'Kunci API Gemini',
    apiKeyPlaceholder: 'Masukkan kunci API Anda...',
    promptPlaceholder: 'Deskripsikan situs Anda (misal: "Halaman arahan modern untuk kedai kopi dengan menu dan formulir kontak")...',
    generateBtn: 'Buat Situs',
    historyTitle: 'Proyek Terkini',
    noHistory: 'Belum ada proyek.',
    resetData: 'Hapus Semua Data',
    editLast: 'Edit Prompt Terakhir',
    darkTheme: 'Mode Gelap',
    lightTheme: 'Mode Terang',
    settings: 'Pengaturan',
    modelLabel: 'Pilih Model',
    tempLabel: 'Kreativitas (Temperature)',
    copyBtn: 'Salin',
    exportHtml: 'Ekspor HTML Tunggal',
    exportZip: 'Ekspor ZIP',
    previewBtn: 'Pratinjau Langsung',
    continueEdit: 'Lanjutkan Edit',
    backToPrompt: 'Kembali ke Setup',
    saveLocal: 'Simpan Lokal',
    aiImprovePlaceholder: 'Minta AI untuk mengubah sesuatu...',
    aiImproveBtn: 'Terapkan Perubahan AI'
  }
};
