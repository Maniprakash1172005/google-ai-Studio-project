
import React from 'react';
import { TemplateId } from '../types';
import { Layout, Palette, Zap } from 'lucide-react';

interface TemplateSwitcherProps {
  currentTemplate: TemplateId;
  onTemplateChange: (id: TemplateId) => void;
}

const TemplateSwitcher: React.FC<TemplateSwitcherProps> = ({ currentTemplate, onTemplateChange }) => {
  const templates = [
    { id: 'classic' as TemplateId, name: 'Classic', icon: <Layout className="w-4 h-4" /> },
    { id: 'modern' as TemplateId, name: 'Modern', icon: <Zap className="w-4 h-4" /> },
    { id: 'minimal' as TemplateId, name: 'Minimal', icon: <Palette className="w-4 h-4" /> },
  ];

  return (
    <div className="flex bg-white rounded-xl shadow-sm p-1 border border-slate-200">
      {templates.map((template) => (
        <button
          key={template.id}
          onClick={() => onTemplateChange(template.id)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            currentTemplate === template.id
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          {template.icon}
          {template.name}
        </button>
      ))}
    </div>
  );
};

export default TemplateSwitcher;
