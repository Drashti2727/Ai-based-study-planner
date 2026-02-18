
import React, { useState, useRef } from 'react';
import { Sparkles, Loader2, BrainCircuit, FileText, Upload, X, Check } from 'lucide-react';
import { PlanGenerationInput } from '../types';

interface PlanCreatorProps {
  onGenerate: (data: PlanGenerationInput) => Promise<void>;
  isGenerating: boolean;
}

const PlanCreator: React.FC<PlanCreatorProps> = ({ onGenerate, isGenerating }) => {
  const [formData, setFormData] = useState<PlanGenerationInput>({
    subject: '',
    syllabus: '',
    examDate: '',
    dailyStudyHours: 2,
    learningStyle: 'visual',
  });
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const base64String = (reader.result as string).split(',')[1];
        resolve(base64String);
      };
      reader.onerror = error => reject(error);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    let fileData;
    if (file) {
      const base64 = await convertToBase64(file);
      fileData = {
        base64,
        mimeType: file.type
      };
    }
    onGenerate({ ...formData, fileData });
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => setIsDragging(false);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type === 'application/pdf') {
        setFile(droppedFile);
      } else {
        alert("Please upload a PDF file.");
      }
    }
  };

  const inputClass = "w-full px-6 py-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 focus:ring-4 focus:ring-indigo-500/20 outline-none transition-all text-slate-900 dark:text-slate-100 placeholder-slate-400 font-medium backdrop-blur-md";

  return (
    <div className="max-w-3xl mx-auto glass rounded-[3.5rem] shadow-3xl overflow-hidden border border-white/40 dark:border-white/10 animate-in fade-in zoom-in duration-500">
      <div className="p-10 border-b border-white/20 bg-gradient-to-br from-indigo-500/10 via-transparent to-violet-500/5">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 glass rounded-3xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-lg shadow-indigo-100/50 dark:shadow-none">
            <BrainCircuit className="w-9 h-9" />
          </div>
          <div>
            <h2 className="text-3xl font-black text-slate-800 dark:text-white tracking-tight">Plan Your Success</h2>
            <p className="text-slate-500 dark:text-slate-400 font-medium">Syllabus-to-Roadmap orchestration via Gemini AI</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-10 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] ml-2">Subject Identity</label>
            <input 
              required
              type="text"
              placeholder="e.g. Molecular Biology"
              className={inputClass}
              value={formData.subject}
              onChange={(e) => setFormData({...formData, subject: e.target.value})}
            />
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] ml-2">Target Deadline</label>
            <input 
              required
              type="date"
              className={inputClass}
              value={formData.examDate}
              onChange={(e) => setFormData({...formData, examDate: e.target.value})}
            />
          </div>
        </div>

        {/* PDF Upload Zone */}
        <div className="space-y-3">
          <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] ml-2">Syllabus Asset (PDF)</label>
          <div 
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`relative border-2 border-dashed rounded-[3rem] p-12 transition-all duration-500 cursor-pointer flex flex-col items-center justify-center gap-4 ${
              isDragging 
                ? 'border-indigo-500 bg-indigo-500/10 scale-[0.99] shadow-inner-indigo' 
                : 'border-slate-300 dark:border-slate-700 hover:border-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
            }`}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept=".pdf" 
              onChange={handleFileChange} 
            />
            {file ? (
              <div className="flex items-center gap-6 glass px-8 py-5 rounded-3xl border border-emerald-500/30 w-full max-w-md animate-in zoom-in duration-500">
                <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xl shadow-emerald-200/50">
                  <FileText className="text-white w-7 h-7" />
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="text-sm font-black text-slate-800 dark:text-white truncate">{file.name}</p>
                  <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-black uppercase tracking-[0.15em] flex items-center gap-1.5 mt-0.5">
                    <Check className="w-3.5 h-3.5" /> Source Document Linked
                  </p>
                </div>
                <button 
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setFile(null); }}
                  className="p-3 hover:bg-rose-500 hover:text-white rounded-2xl text-slate-400 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <>
                <div className="w-20 h-20 glass rounded-[2rem] flex items-center justify-center text-slate-400 shadow-xl border-white/50">
                  <Upload className="w-9 h-9" />
                </div>
                <div className="text-center">
                  <p className="text-base font-black text-slate-800 dark:text-white">Relocate your PDF here</p>
                  <p className="text-xs text-slate-500 font-medium">Drag & drop or touch to browse directory</p>
                </div>
              </>
            )}
          </div>
        </div>

        {!file && (
          <div className="space-y-3 animate-in slide-in-from-top-4">
            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] ml-2">Manual Curriculum Input</label>
            <textarea 
              rows={4}
              placeholder="If no PDF is available, specify your objectives here..."
              className={`${inputClass} resize-none min-h-[120px]`}
              value={formData.syllabus}
              onChange={(e) => setFormData({...formData, syllabus: e.target.value})}
            />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] ml-2">Focus Budget (Daily)</label>
            <div className="relative">
              <input 
                type="number"
                min="1"
                max="24"
                className={inputClass}
                value={formData.dailyStudyHours}
                onChange={(e) => setFormData({...formData, dailyStudyHours: parseInt(e.target.value)})}
              />
              <span className="absolute right-6 top-1/2 -translate-y-1/2 text-xs font-black text-slate-400 uppercase">Hours</span>
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] ml-2">Cognitive Strategy</label>
            <select 
              className={inputClass}
              value={formData.learningStyle}
              onChange={(e) => setFormData({...formData, learningStyle: e.target.value as any})}
            >
              <option value="visual">Visual & Spatial</option>
              <option value="reading">Textual Analysis</option>
              <option value="practical">Project Applied</option>
            </select>
          </div>
        </div>

        <button
          disabled={isGenerating}
          type="submit"
          className="w-full h-20 bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-black rounded-3xl shadow-3xl shadow-indigo-300 dark:shadow-none transition-all transform active:scale-[0.97] flex items-center justify-center gap-4 group disabled:opacity-70"
        >
          {isGenerating ? (
            <>
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 bg-white rounded-full animate-bounce [animation-delay:-0.3s]" />
                <div className="w-2.5 h-2.5 bg-white rounded-full animate-bounce [animation-delay:-0.15s]" />
                <div className="w-2.5 h-2.5 bg-white rounded-full animate-bounce" />
              </div>
              Architecting Roadmap...
            </>
          ) : (
            <>
              <Sparkles className="w-7 h-7 group-hover:rotate-45 transition-transform duration-500" />
              <span className="text-xl tracking-tight">Generate Intelligence</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default PlanCreator;
