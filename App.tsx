
import React, { useState, useRef } from 'react';
import { Download, FileText, Github, Heart, Share2, Sparkles } from 'lucide-react';
import Editor from './components/Editor';
import Preview from './components/Preview';
import TemplateSwitcher from './components/TemplateSwitcher';
import { ResumeData, TemplateId } from './types';
import { INITIAL_RESUME_DATA } from './constants';
// @ts-ignore
import html2pdf from 'html2pdf.js';

const App: React.FC = () => {
  const [resumeData, setResumeData] = useState<ResumeData>(INITIAL_RESUME_DATA);
  const [templateId, setTemplateId] = useState<TemplateId>('modern');
  const [isExporting, setIsExporting] = useState(false);

  const handleDownloadPdf = () => {
    const element = document.getElementById('resume-content');
    if (!element) return;

    setIsExporting(true);
    
    const opt = {
      margin: 0,
      filename: `${resumeData.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().from(element).set(opt).save().finally(() => {
      setIsExporting(false);
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <FileText className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-black text-slate-800 tracking-tight">GradResume <span className="text-blue-600">AI</span></h1>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            <TemplateSwitcher 
              currentTemplate={templateId} 
              onTemplateChange={setTemplateId} 
            />
            <button
              onClick={handleDownloadPdf}
              disabled={isExporting}
              className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-xl font-bold transition-all shadow-lg shadow-blue-200"
            >
              {isExporting ? <Sparkles className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
              {isExporting ? 'Preparing PDF...' : 'Download PDF'}
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Editor Side */}
        <div className="lg:col-span-5 space-y-6 h-[calc(100vh-140px)] overflow-y-auto no-scrollbar pr-2">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="text-blue-500 w-5 h-5" />
            <h2 className="text-lg font-bold text-slate-800">Build Your Resume</h2>
          </div>
          <Editor data={resumeData} onChange={setResumeData} />
          
          {/* Mobile Download - only visible on small screens */}
          <div className="lg:hidden mt-8">
            <button
              onClick={handleDownloadPdf}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-blue-600 text-white rounded-xl font-bold shadow-xl"
            >
              <Download className="w-5 h-5" /> Download PDF
            </button>
          </div>
        </div>

        {/* Preview Side */}
        <div className="lg:col-span-7 bg-slate-100 rounded-3xl p-4 lg:p-8 flex justify-center items-start h-[calc(100vh-140px)] overflow-y-auto overflow-x-hidden relative border border-slate-200">
           {/* Floating template picker for mobile preview visibility */}
           <div className="absolute top-4 right-4 z-10 scale-90 md:hidden">
              <TemplateSwitcher 
                currentTemplate={templateId} 
                onTemplateChange={setTemplateId} 
              />
           </div>
           
           <Preview data={resumeData} templateId={templateId} />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 p-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
          <div className="flex items-center gap-2">
            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> for Class of 2024
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-blue-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Terms</a>
            <a href="#" className="hover:text-blue-600 transition-colors flex items-center gap-1">
              <Github className="w-4 h-4" /> Source
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
