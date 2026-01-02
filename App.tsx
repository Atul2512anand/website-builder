
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  AppView, 
  PromptHistory, 
  WebsiteCode, 
  Language, 
  TranslationStrings 
} from './types';
import { storage } from './utils/storage';
import { TRANSLATIONS, MODELS } from './constants';
import { generateWebsite, editWebsiteWithAI } from './services/gemini';
import { exportAsSingleHtml, exportAsZip } from './utils/export';

// Inline Icons (Lucide-like)
const Icon = {
  Moon: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>,
  Sun: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>,
  Settings: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.72v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>,
  Trash: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>,
  Plus: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>,
  ArrowRight: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>,
  Code: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
  FileText: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14.5 2 14.5 7.5 20 7.5"/></svg>,
  Eye: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>,
  Download: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>,
  ArrowLeft: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>,
  Save: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>,
};

export default function App() {
  const [view, setView] = useState<AppView>(AppView.GENERATOR);
  const [lang, setLang] = useState<Language>(storage.getLang() as Language);
  const [theme, setTheme] = useState(storage.getTheme());
  const [apiKey, setApiKey] = useState(storage.getApiKey());
  const [prompt, setPrompt] = useState('');
  const [model, setModel] = useState(MODELS[0].value);
  const [temperature, setTemperature] = useState(0.7);
  const [image, setImage] = useState<string | null>(null);
  const [history, setHistory] = useState<PromptHistory[]>(storage.getHistory());
  const [isLoading, setIsLoading] = useState(false);
  const [currentCode, setCurrentCode] = useState<WebsiteCode | null>(null);
  const [currentId, setCurrentId] = useState<string | null>(null);
  
  // Editor State
  const [activeTab, setActiveTab] = useState<'html' | 'css' | 'js'>('html');
  const [editCode, setEditCode] = useState<WebsiteCode>({ html: '', css: '', js: '' });
  const [aiEditPrompt, setAiEditPrompt] = useState('');

  const t: TranslationStrings = TRANSLATIONS[lang];

  useEffect(() => {
    storage.setTheme(theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.classList.add('bg-slate-900', 'text-slate-100');
      document.body.classList.remove('bg-slate-50', 'text-slate-900');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.add('bg-slate-50', 'text-slate-900');
      document.body.classList.remove('bg-slate-900', 'text-slate-100');
    }
  }, [theme]);

  useEffect(() => {
    storage.setLang(lang);
  }, [lang]);

  const handleGenerate = async () => {
    if (!apiKey) {
      alert("Please provide an API Key.");
      return;
    }
    if (!prompt) return;

    setIsLoading(true);
    try {
      const code = await generateWebsite(apiKey, prompt, model, temperature, image || undefined);
      const newHistory: PromptHistory = {
        id: Date.now().toString(),
        prompt,
        timestamp: Date.now(),
        code,
        imageUrl: image || undefined,
        model
      };
      storage.addHistory(newHistory);
      setHistory(storage.getHistory());
      setCurrentCode(code);
      setCurrentId(newHistory.id);
      setEditCode(code);
    } catch (err: any) {
      alert("Generation failed: " + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleHistorySelect = (item: PromptHistory) => {
    setPrompt(item.prompt);
    setCurrentCode(item.code);
    setCurrentId(item.id);
    setEditCode(item.code);
    setModel(item.model);
    setImage(item.imageUrl || null);
    setView(AppView.GENERATOR);
  };

  const resetAllData = () => {
    if (confirm("Clear all data including API Key?")) {
      storage.clearAll();
      window.location.reload();
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAiEdit = async () => {
    if (!aiEditPrompt || !apiKey) return;
    setIsLoading(true);
    try {
      const updated = await editWebsiteWithAI(apiKey, editCode, aiEditPrompt, model);
      setEditCode(updated);
      setAiEditPrompt('');
    } catch (err: any) {
      alert("AI Edit failed: " + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const saveEditsLocally = () => {
    if (!currentId) return;
    const currentHistory = storage.getHistory();
    const updated = currentHistory.map(h => h.id === currentId ? { ...h, code: editCode } : h);
    storage.setHistory(updated);
    setHistory(updated);
    alert("Saved changes to browser history.");
  };

  const openLivePreview = () => {
    const blob = new Blob([`
      <!DOCTYPE html>
      <html>
        <head><style>${editCode.css}</style></head>
        <body>
          ${editCode.html}
          <script>${editCode.js}</script>
        </body>
      </html>
    `], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
  };

  // Rendering components
  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-y-auto hidden md:block">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="bg-indigo-600 text-white p-2 rounded-lg">
              <Icon.Code />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">Fluxo AI</h1>
          </div>

          <div className="mb-6">
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">{t.historyTitle}</h2>
            {history.length === 0 ? (
              <p className="text-sm text-slate-500 italic">{t.noHistory}</p>
            ) : (
              <div className="space-y-2">
                {history.map(item => (
                  <button
                    key={item.id}
                    onClick={() => handleHistorySelect(item)}
                    className={`w-full text-left p-3 rounded-lg text-sm transition-colors ${currentId === item.id ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600' : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'}`}
                  >
                    <div className="truncate font-medium">{item.prompt}</div>
                    <div className="text-[10px] opacity-60 mt-1">{new Date(item.timestamp).toLocaleDateString()}</div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button 
            onClick={resetAllData}
            className="flex items-center gap-2 text-xs text-rose-500 hover:text-rose-600 transition-colors mt-8"
          >
            <Icon.Trash /> {t.resetData}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col bg-slate-50 dark:bg-slate-950 overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm flex items-center justify-between px-6 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            {view === AppView.EDITOR && (
              <button 
                onClick={() => setView(AppView.GENERATOR)}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                title={t.backToPrompt}
              >
                <Icon.ArrowLeft />
              </button>
            )}
            <h2 className="font-semibold">{view === AppView.GENERATOR ? t.subtitle : 'Live Code Editor'}</h2>
          </div>
          
          <div className="flex items-center gap-3">
            <select 
              value={lang} 
              onChange={(e) => setLang(e.target.value as Language)}
              className="bg-transparent text-sm border-none focus:ring-0 cursor-pointer"
            >
              <option value="en">English</option>
              <option value="id">Indonesian</option>
            </select>
            <button 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
            >
              {theme === 'dark' ? <Icon.Sun /> : <Icon.Moon />}
            </button>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
          {view === AppView.GENERATOR ? (
            <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              
              {/* Setup Section */}
              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 space-y-6">
                {/* API Key */}
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2"><Icon.Settings /> {t.apiKeyLabel}</label>
                  <input 
                    type="password"
                    value={apiKey}
                    onChange={(e) => { setApiKey(e.target.value); storage.setApiKey(e.target.value); }}
                    placeholder={t.apiKeyPlaceholder}
                    className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl p-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  />
                </div>

                {/* Prompt */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t.promptPlaceholder}</label>
                  <textarea 
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    rows={4}
                    className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl p-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
                    placeholder="Describe your perfect website..."
                  />
                </div>

                {/* Advanced Config */}
                <div className="grid md:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t.modelLabel}</label>
                    <select 
                      value={model}
                      onChange={(e) => setModel(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl p-3 text-sm outline-none"
                    >
                      {MODELS.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium flex justify-between">{t.tempLabel} <span>{temperature}</span></label>
                    <input 
                      type="range" min="0" max="1" step="0.1" 
                      value={temperature}
                      onChange={(e) => setTemperature(parseFloat(e.target.value))}
                      className="w-full accent-indigo-600"
                    />
                  </div>
                </div>

                {/* Image Reference */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Reference Image (Optional)</label>
                  <div className="flex items-center gap-4">
                    <label className="cursor-pointer bg-slate-50 dark:bg-slate-800 border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-indigo-400 p-4 rounded-xl transition-all flex flex-col items-center justify-center text-xs text-slate-500 gap-2 w-32 h-32">
                      <Icon.Plus />
                      <span>{image ? 'Change Image' : 'Upload'}</span>
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                    {image && (
                      <div className="relative w-32 h-32 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
                        <img src={image} className="w-full h-full object-cover" />
                        <button onClick={() => setImage(null)} className="absolute top-1 right-1 bg-rose-500 text-white p-1 rounded-full"><Icon.Trash /></button>
                      </div>
                    )}
                  </div>
                </div>

                <button 
                  disabled={isLoading || !prompt || !apiKey}
                  onClick={handleGenerate}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white py-4 rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-3 active:scale-[0.98]"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : <Icon.Plus />}
                  {t.generateBtn}
                </button>
              </div>

              {/* Result Preview */}
              {currentCode && !isLoading && (
                <div className="space-y-6 animate-in fade-in duration-700">
                  <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                    <h3 className="text-lg font-bold">Generated Website</h3>
                    <div className="flex gap-2 flex-wrap justify-center">
                      <button 
                        onClick={() => setView(AppView.EDITOR)}
                        className="bg-slate-800 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2 hover:bg-slate-700"
                      >
                        <Icon.Code /> {t.continueEdit}
                      </button>
                      <button 
                        onClick={openLivePreview}
                        className="bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 px-4 py-2 rounded-lg text-sm flex items-center gap-2 hover:bg-indigo-200"
                      >
                        <Icon.Eye /> {t.previewBtn}
                      </button>
                    </div>
                  </div>

                  {/* Mock Browser Frame for Iframe Preview */}
                  <div className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl">
                    <div className="bg-slate-100 dark:bg-slate-800 h-10 flex items-center px-4 gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-rose-400" />
                        <div className="w-3 h-3 rounded-full bg-amber-400" />
                        <div className="w-3 h-3 rounded-full bg-emerald-400" />
                      </div>
                      <div className="flex-1 max-w-sm mx-auto bg-white dark:bg-slate-900 h-6 rounded px-3 text-[10px] flex items-center opacity-60">https://fluxo-ai.web/preview</div>
                    </div>
                    <div className="h-[500px] w-full bg-white">
                      <iframe 
                        title="Website Preview"
                        className="w-full h-full border-none"
                        srcDoc={`
                          <!DOCTYPE html>
                          <html>
                            <head><style>${currentCode.css}</style></head>
                            <body>
                              ${currentCode.html}
                              <script>${currentCode.js}</script>
                            </body>
                          </html>
                        `}
                      />
                    </div>
                  </div>

                  {/* Quick Export */}
                  <div className="flex justify-center gap-4">
                    <button onClick={() => exportAsSingleHtml(currentCode!)} className="flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-600 transition-colors">
                      <Icon.FileText /> {t.exportHtml}
                    </button>
                    <button onClick={() => exportAsZip(currentCode!)} className="flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-600 transition-colors">
                      <Icon.Download /> {t.exportZip}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Editor View */
            <div className="h-full flex flex-col gap-6 animate-in slide-in-from-right-4 duration-500">
              <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
                
                {/* Editor Panel */}
                <div className="flex-1 flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
                  <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-4">
                    <div className="flex gap-4">
                      {(['html', 'css', 'js'] as const).map(tab => (
                        <button
                          key={tab}
                          onClick={() => setActiveTab(tab)}
                          className={`py-4 px-2 text-sm font-medium border-b-2 transition-all ${activeTab === tab ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
                        >
                          {tab.toUpperCase()}
                        </button>
                      ))}
                    </div>
                    <button onClick={saveEditsLocally} className="text-xs text-indigo-600 font-semibold hover:bg-indigo-50 p-1 rounded px-2">{t.saveLocal}</button>
                  </div>
                  <div className="flex-1 relative font-mono text-sm">
                    <textarea 
                      value={editCode[activeTab]}
                      onChange={(e) => setEditCode({...editCode, [activeTab]: e.target.value})}
                      spellCheck={false}
                      className="absolute inset-0 w-full h-full p-6 resize-none bg-transparent outline-none leading-relaxed dark:text-indigo-200"
                    />
                  </div>
                </div>

                {/* Preview Panel */}
                <div className="flex-1 bg-white rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm flex flex-col">
                  <div className="bg-slate-100 dark:bg-slate-800 h-10 flex items-center px-4 justify-between">
                    <span className="text-xs font-medium text-slate-500">Live Preview</span>
                    <button onClick={openLivePreview} className="text-[10px] text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">Full Preview</button>
                  </div>
                  <div className="flex-1 bg-white">
                    <iframe 
                      title="Editor Preview"
                      className="w-full h-full border-none"
                      srcDoc={`
                        <!DOCTYPE html>
                        <html>
                          <head><style>${editCode.css}</style></head>
                          <body>
                            ${editCode.html}
                            <script>${editCode.js}</script>
                          </body>
                        </html>
                      `}
                    />
                  </div>
                </div>
              </div>

              {/* AI Help Section in Editor */}
              <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row gap-4 items-center">
                <div className="bg-indigo-50 dark:bg-indigo-900/20 p-2 rounded-full text-indigo-600">
                  <Icon.Code />
                </div>
                <input 
                  type="text"
                  value={aiEditPrompt}
                  onChange={(e) => setAiEditPrompt(e.target.value)}
                  placeholder={t.aiImprovePlaceholder}
                  className="flex-1 bg-slate-50 dark:bg-slate-800 border-none rounded-xl p-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
                <button 
                  disabled={isLoading || !aiEditPrompt}
                  onClick={handleAiEdit}
                  className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white px-6 py-3 rounded-xl text-sm font-bold flex items-center gap-2"
                >
                  {isLoading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Icon.ArrowRight />}
                  {t.aiImproveBtn}
                </button>
              </div>

              {/* Editor Actions Footer */}
              <div className="flex justify-between items-center px-2">
                <button onClick={() => setView(AppView.GENERATOR)} className="text-sm flex items-center gap-2 text-slate-500 hover:text-slate-800">
                  <Icon.ArrowLeft /> {t.backToPrompt}
                </button>
                <div className="flex gap-4">
                  <button onClick={() => exportAsSingleHtml(editCode)} className="text-xs font-semibold text-slate-400 hover:text-indigo-600">HTML File</button>
                  <button onClick={() => exportAsZip(editCode)} className="text-xs font-semibold text-slate-400 hover:text-indigo-600">ZIP Bundle</button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Global Loading Overlay (Optional or inline) */}
        {isLoading && view === AppView.GENERATOR && (
          <div className="fixed inset-0 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md z-50 flex flex-col items-center justify-center space-y-4">
             <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
             <p className="text-indigo-600 font-medium animate-pulse">Fluxo is crafting your website...</p>
             <p className="text-xs text-slate-400">Usually takes 10-20 seconds</p>
          </div>
        )}

        <footer className="h-10 border-t border-slate-200 dark:border-slate-800 flex items-center justify-center text-[10px] text-slate-400">
          Built by Fluxo – Generate static websites from AI prompts.
        </footer>
      </main>

      {/* Script for JSZip in export utility */}
      <script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>
    </div>
  );
}
