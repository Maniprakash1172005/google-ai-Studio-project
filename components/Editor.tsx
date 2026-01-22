
import React, { useState } from 'react';
import { ResumeData, Education, Experience, Project } from '../types';
import { User, GraduationCap, Briefcase, Code, Settings, Plus, Trash2, Wand2, Loader2 } from 'lucide-react';
import { polishText } from '../services/geminiService';

interface EditorProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

const Editor: React.FC<EditorProps> = ({ data, onChange }) => {
  const [activeTab, setActiveTab] = useState<'info' | 'edu' | 'exp' | 'projects' | 'skills'>('info');
  const [polishingField, setPolishingField] = useState<string | null>(null);

  const handlePersonalInfoChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    onChange({
      ...data,
      personalInfo: { ...data.personalInfo, [name]: value }
    });
  };

  const handlePolish = async (fieldName: string, currentText: string, context: 'summary' | 'experience' | 'project') => {
    if (!currentText.trim()) return;
    setPolishingField(fieldName);
    const polished = await polishText(currentText, context);
    
    if (context === 'summary') {
      onChange({ ...data, personalInfo: { ...data.personalInfo, summary: polished } });
    } else if (context === 'experience') {
      const [id] = fieldName.split('-');
      onChange({
        ...data,
        experience: data.experience.map(exp => exp.id === id ? { ...exp, description: polished } : exp)
      });
    } else if (context === 'project') {
      const [id] = fieldName.split('-');
      onChange({
        ...data,
        projects: data.projects.map(p => p.id === id ? { ...p, description: polished } : p)
      });
    }
    setPolishingField(null);
  };

  const addEducation = () => {
    const newEdu: Education = { id: Date.now().toString(), institution: '', degree: '', graduationDate: '', gpa: '' };
    onChange({ ...data, education: [...data.education, newEdu] });
  };

  const removeEducation = (id: string) => {
    onChange({ ...data, education: data.education.filter(e => e.id !== id) });
  };

  const addExperience = () => {
    const newExp: Experience = { id: Date.now().toString(), company: '', position: '', startDate: '', endDate: '', description: '' };
    onChange({ ...data, experience: [...data.experience, newExp] });
  };

  const addProject = () => {
    const newProj: Project = { id: Date.now().toString(), title: '', technologies: '', description: '', link: '' };
    onChange({ ...data, projects: [...data.projects, newProj] });
  };

  const renderInfo = () => (
    <div className="space-y-4 animate-fade-in">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-500 uppercase">Full Name</label>
          <input
            type="text"
            name="fullName"
            value={data.personalInfo.fullName}
            onChange={handlePersonalInfoChange}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-500 uppercase">Email</label>
          <input
            type="email"
            name="email"
            value={data.personalInfo.email}
            onChange={handlePersonalInfoChange}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
      </div>
      <div className="space-y-1">
        <label className="text-xs font-semibold text-slate-500 uppercase flex justify-between">
          Professional Summary
          <button 
            onClick={() => handlePolish('summary', data.personalInfo.summary, 'summary')}
            disabled={polishingField === 'summary'}
            className="text-blue-600 hover:text-blue-800 flex items-center gap-1 text-[10px]"
          >
            {polishingField === 'summary' ? <Loader2 className="w-3 h-3 animate-spin" /> : <Wand2 className="w-3 h-3" />}
            AI Polish
          </button>
        </label>
        <textarea
          name="summary"
          rows={4}
          value={data.personalInfo.summary}
          onChange={handlePersonalInfoChange}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-500 uppercase">LinkedIn URL</label>
          <input
            type="text"
            name="linkedin"
            value={data.personalInfo.linkedin}
            onChange={handlePersonalInfoChange}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-500 uppercase">GitHub URL</label>
          <input
            type="text"
            name="github"
            value={data.personalInfo.github}
            onChange={handlePersonalInfoChange}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
      </div>
    </div>
  );

  const renderEducation = () => (
    <div className="space-y-6">
      {data.education.map((edu, idx) => (
        <div key={edu.id} className="p-4 border rounded-xl bg-slate-50 relative group">
          <button 
            onClick={() => removeEducation(edu.id)}
            className="absolute top-4 right-4 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <div className="grid grid-cols-2 gap-4">
            <input
              placeholder="Institution"
              className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
              value={edu.institution}
              onChange={(e) => {
                const newList = [...data.education];
                newList[idx].institution = e.target.value;
                onChange({ ...data, education: newList });
              }}
            />
            <input
              placeholder="Degree"
              className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
              value={edu.degree}
              onChange={(e) => {
                const newList = [...data.education];
                newList[idx].degree = e.target.value;
                onChange({ ...data, education: newList });
              }}
            />
            <input
              placeholder="Graduation Date"
              className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
              value={edu.graduationDate}
              onChange={(e) => {
                const newList = [...data.education];
                newList[idx].graduationDate = e.target.value;
                onChange({ ...data, education: newList });
              }}
            />
            <input
              placeholder="GPA"
              className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
              value={edu.gpa}
              onChange={(e) => {
                const newList = [...data.education];
                newList[idx].gpa = e.target.value;
                onChange({ ...data, education: newList });
              }}
            />
          </div>
        </div>
      ))}
      <button onClick={addEducation} className="w-full py-3 border-2 border-dashed rounded-xl text-slate-500 hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
        <Plus className="w-4 h-4" /> Add Education
      </button>
    </div>
  );

  const renderExperience = () => (
    <div className="space-y-6">
      {data.experience.map((exp, idx) => (
        <div key={exp.id} className="p-4 border rounded-xl bg-slate-50 relative group">
          <button 
            onClick={() => onChange({ ...data, experience: data.experience.filter(e => e.id !== exp.id) })}
            className="absolute top-4 right-4 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <input
              placeholder="Company"
              className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
              value={exp.company}
              onChange={(e) => {
                const newList = [...data.experience];
                newList[idx].company = e.target.value;
                onChange({ ...data, experience: newList });
              }}
            />
            <input
              placeholder="Position"
              className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
              value={exp.position}
              onChange={(e) => {
                const newList = [...data.experience];
                newList[idx].position = e.target.value;
                onChange({ ...data, experience: newList });
              }}
            />
          </div>
          <div className="space-y-1">
            <div className="flex justify-between items-center mb-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Description</label>
              <button 
                onClick={() => handlePolish(`${exp.id}-exp`, exp.description, 'experience')}
                disabled={polishingField === `${exp.id}-exp`}
                className="text-blue-600 hover:text-blue-800 flex items-center gap-1 text-[10px]"
              >
                {polishingField === `${exp.id}-exp` ? <Loader2 className="w-3 h-3 animate-spin" /> : <Wand2 className="w-3 h-3" />}
                AI Polish
              </button>
            </div>
            <textarea
              placeholder="Describe your achievements..."
              rows={3}
              className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
              value={exp.description}
              onChange={(e) => {
                const newList = [...data.experience];
                newList[idx].description = e.target.value;
                onChange({ ...data, experience: newList });
              }}
            />
          </div>
        </div>
      ))}
      <button onClick={addExperience} className="w-full py-3 border-2 border-dashed rounded-xl text-slate-500 hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
        <Plus className="w-4 h-4" /> Add Experience
      </button>
    </div>
  );

  const renderProjects = () => (
    <div className="space-y-6">
      {data.projects.map((p, idx) => (
        <div key={p.id} className="p-4 border rounded-xl bg-slate-50 relative group">
          <button 
            onClick={() => onChange({ ...data, projects: data.projects.filter(proj => proj.id !== p.id) })}
            className="absolute top-4 right-4 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <input
            placeholder="Project Title"
            className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none mb-3"
            value={p.title}
            onChange={(e) => {
              const newList = [...data.projects];
              newList[idx].title = e.target.value;
              onChange({ ...data, projects: newList });
            }}
          />
          <input
            placeholder="Technologies (e.g., React, Node.js)"
            className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none mb-3"
            value={p.technologies}
            onChange={(e) => {
              const newList = [...data.projects];
              newList[idx].technologies = e.target.value;
              onChange({ ...data, projects: newList });
            }}
          />
          <div className="flex justify-between items-center mb-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Description</label>
            <button 
              onClick={() => handlePolish(`${p.id}-proj`, p.description, 'project')}
              disabled={polishingField === `${p.id}-proj`}
              className="text-blue-600 hover:text-blue-800 flex items-center gap-1 text-[10px]"
            >
              {polishingField === `${p.id}-proj` ? <Loader2 className="w-3 h-3 animate-spin" /> : <Wand2 className="w-3 h-3" />}
              AI Polish
            </button>
          </div>
          <textarea
            placeholder="Describe the project goal and impact..."
            rows={2}
            className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
            value={p.description}
            onChange={(e) => {
              const newList = [...data.projects];
              newList[idx].description = e.target.value;
              onChange({ ...data, projects: newList });
            }}
          />
        </div>
      ))}
      <button onClick={addProject} className="w-full py-3 border-2 border-dashed rounded-xl text-slate-500 hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
        <Plus className="w-4 h-4" /> Add Project
      </button>
    </div>
  );

  const renderSkills = () => (
    <div className="space-y-6">
      <div className="space-y-1">
        <label className="text-xs font-semibold text-slate-500 uppercase">Technical Skills (comma separated)</label>
        <textarea
          rows={3}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          value={data.skills.technical.join(', ')}
          onChange={(e) => onChange({ ...data, skills: { ...data.skills, technical: e.target.value.split(',').map(s => s.trim()) } })}
        />
      </div>
      <div className="space-y-1">
        <label className="text-xs font-semibold text-slate-500 uppercase">Soft Skills (comma separated)</label>
        <textarea
          rows={3}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          value={data.skills.soft.join(', ')}
          onChange={(e) => onChange({ ...data, skills: { ...data.skills, soft: e.target.value.split(',').map(s => s.trim()) } })}
        />
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
      <div className="flex border-b overflow-x-auto no-scrollbar">
        {[
          { id: 'info', label: 'Info', icon: User },
          { id: 'edu', label: 'Education', icon: GraduationCap },
          { id: 'exp', label: 'Experience', icon: Briefcase },
          { id: 'projects', label: 'Projects', icon: Code },
          { id: 'skills', label: 'Skills', icon: Settings },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === tab.id ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>
      <div className="p-6">
        {activeTab === 'info' && renderInfo()}
        {activeTab === 'edu' && renderEducation()}
        {activeTab === 'exp' && renderExperience()}
        {activeTab === 'projects' && renderProjects()}
        {activeTab === 'skills' && renderSkills()}
      </div>
    </div>
  );
};

export default Editor;
