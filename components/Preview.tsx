
import React from 'react';
import { ResumeData, TemplateId } from '../types';
import { Mail, Phone, Linkedin, Github, MapPin } from 'lucide-react';

interface PreviewProps {
  data: ResumeData;
  templateId: TemplateId;
}

const Preview: React.FC<PreviewProps> = ({ data, templateId }) => {
  const { personalInfo, education, experience, projects, skills } = data;

  const renderClassic = () => (
    <div className="p-10 bg-white min-h-full font-serif text-slate-900" id="resume-content">
      <div className="text-center mb-6">
        <h1 className="text-4xl font-bold uppercase tracking-wide mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{personalInfo.fullName}</h1>
        <div className="flex flex-wrap justify-center gap-4 text-xs font-medium text-slate-600 italic">
          <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {personalInfo.email}</span>
          <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {personalInfo.phone}</span>
          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {personalInfo.location}</span>
        </div>
        <div className="flex justify-center gap-4 mt-2 text-xs text-blue-800 underline">
          {personalInfo.linkedin && <a href={`https://${personalInfo.linkedin}`} target="_blank">{personalInfo.linkedin}</a>}
          {personalInfo.github && <a href={`https://${personalInfo.github}`} target="_blank">{personalInfo.github}</a>}
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-lg font-bold border-b-2 border-slate-300 uppercase mb-2">Professional Summary</h2>
        <p className="text-sm leading-relaxed text-slate-700">{personalInfo.summary}</p>
      </div>

      <div className="mb-6">
        <h2 className="text-lg font-bold border-b-2 border-slate-300 uppercase mb-2">Education</h2>
        {education.map((edu) => (
          <div key={edu.id} className="mb-2 flex justify-between items-start">
            <div>
              <h3 className="font-bold text-sm">{edu.institution}</h3>
              <p className="text-sm italic">{edu.degree}</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold">{edu.graduationDate}</p>
              <p className="text-xs">GPA: {edu.gpa}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mb-6">
        <h2 className="text-lg font-bold border-b-2 border-slate-300 uppercase mb-2">Experience</h2>
        {experience.map((exp) => (
          <div key={exp.id} className="mb-4">
            <div className="flex justify-between items-start mb-1">
              <div>
                <h3 className="font-bold text-sm">{exp.company}</h3>
                <p className="text-sm italic font-medium">{exp.position}</p>
              </div>
              <p className="text-xs font-bold whitespace-nowrap">{exp.startDate} – {exp.endDate}</p>
            </div>
            <p className="text-sm text-slate-700 leading-snug">{exp.description}</p>
          </div>
        ))}
      </div>

      <div className="mb-6">
        <h2 className="text-lg font-bold border-b-2 border-slate-300 uppercase mb-2">Projects</h2>
        {projects.map((p) => (
          <div key={p.id} className="mb-3">
            <div className="flex justify-between items-center mb-1">
              <h3 className="font-bold text-sm">{p.title} <span className="text-xs font-normal text-slate-500">| {p.technologies}</span></h3>
              {p.link && <span className="text-xs text-blue-700 underline">{p.link}</span>}
            </div>
            <p className="text-sm text-slate-700 leading-snug">{p.description}</p>
          </div>
        ))}
      </div>

      <div>
        <h2 className="text-lg font-bold border-b-2 border-slate-300 uppercase mb-2">Skills</h2>
        <div className="text-sm">
          <p className="mb-1"><span className="font-bold">Technical:</span> {skills.technical.join(', ')}</p>
          <p><span className="font-bold">Soft Skills:</span> {skills.soft.join(', ')}</p>
        </div>
      </div>
    </div>
  );

  const renderModern = () => (
    <div className="bg-white min-h-full flex text-slate-800" id="resume-content">
      {/* Sidebar */}
      <div className="w-1/3 bg-slate-100 p-8 border-r">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-blue-700 leading-none mb-4">{personalInfo.fullName}</h1>
          <p className="text-sm text-slate-600 font-medium mb-6 uppercase tracking-widest">Final Year Student</p>
          
          <div className="space-y-4 text-xs">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-lg shadow-sm"><Mail className="w-3 h-3 text-blue-600" /></div>
              <span className="break-all">{personalInfo.email}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-lg shadow-sm"><Phone className="w-3 h-3 text-blue-600" /></div>
              <span>{personalInfo.phone}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-lg shadow-sm"><Linkedin className="w-3 h-3 text-blue-600" /></div>
              <span>{personalInfo.linkedin}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-lg shadow-sm"><Github className="w-3 h-3 text-blue-600" /></div>
              <span>{personalInfo.github}</span>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Skills</h2>
          <div className="flex flex-wrap gap-2 mb-4">
            {skills.technical.map((s, i) => (
              <span key={i} className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-[10px] font-bold">{s}</span>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {skills.soft.map((s, i) => (
              <span key={i} className="px-2 py-1 bg-slate-200 text-slate-700 rounded text-[10px] font-bold">{s}</span>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Education</h2>
          {education.map((edu) => (
            <div key={edu.id} className="mb-4">
              <h3 className="font-bold text-xs">{edu.institution}</h3>
              <p className="text-[10px] text-blue-600 mb-1">{edu.degree}</p>
              <div className="flex justify-between text-[10px] text-slate-500 font-medium">
                <span>{edu.graduationDate}</span>
                <span>GPA: {edu.gpa}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="w-2/3 p-8">
        <section className="mb-8">
          <h2 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-2">
            <div className="w-8 h-[1px] bg-slate-300"></div> Summary
          </h2>
          <p className="text-sm leading-relaxed italic text-slate-600">{personalInfo.summary}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
            <div className="w-8 h-[1px] bg-slate-300"></div> Experience
          </h2>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-6 relative pl-4 border-l border-blue-200">
              <div className="absolute top-0 left-[-4.5px] w-2 h-2 rounded-full bg-blue-500"></div>
              <h3 className="text-sm font-bold text-slate-800">{exp.position}</h3>
              <div className="flex justify-between text-[10px] font-bold text-blue-600 mb-2 uppercase">
                <span>{exp.company}</span>
                <span>{exp.startDate} – {exp.endDate}</span>
              </div>
              <p className="text-sm text-slate-600">{exp.description}</p>
            </div>
          ))}
        </section>

        <section>
          <h2 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
            <div className="w-8 h-[1px] bg-slate-300"></div> Key Projects
          </h2>
          {projects.map((p) => (
            <div key={p.id} className="mb-5">
              <h3 className="text-sm font-bold text-slate-800 mb-1">{p.title}</h3>
              <p className="text-[10px] font-bold text-slate-400 mb-2 uppercase tracking-wide">{p.technologies}</p>
              <p className="text-sm text-slate-600 leading-snug">{p.description}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );

  const renderMinimal = () => (
    <div className="p-12 bg-white min-h-full font-sans text-slate-700" id="resume-content">
      <div className="mb-12">
        <h1 className="text-5xl font-light tracking-tight text-slate-900 mb-4">{personalInfo.fullName}</h1>
        <div className="flex gap-6 text-[11px] font-medium tracking-widest uppercase text-slate-400">
          <span>{personalInfo.email}</span>
          <span>&bull;</span>
          <span>{personalInfo.location}</span>
          <span>&bull;</span>
          <span>{personalInfo.linkedin}</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-12 mb-12">
        <div className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600">Education</div>
        <div className="col-span-3 space-y-6">
          {education.map((edu) => (
            <div key={edu.id}>
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="text-lg font-medium text-slate-900">{edu.institution}</h3>
                <span className="text-xs font-mono">{edu.graduationDate}</span>
              </div>
              <p className="text-sm font-medium text-slate-500">{edu.degree} &bull; GPA: {edu.gpa}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-12 mb-12">
        <div className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600">Experience</div>
        <div className="col-span-3 space-y-8">
          {experience.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between items-baseline mb-2">
                <h3 className="text-lg font-medium text-slate-900">{exp.company}</h3>
                <span className="text-xs font-mono">{exp.startDate} – {exp.endDate}</span>
              </div>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">{exp.position}</p>
              <p className="text-sm leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-12 mb-12">
        <div className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600">Projects</div>
        <div className="col-span-3 space-y-8">
          {projects.map((p) => (
            <div key={p.id}>
              <h3 className="text-lg font-medium text-slate-900 mb-1">{p.title}</h3>
              <p className="text-xs font-mono text-blue-500 mb-3">{p.technologies}</p>
              <p className="text-sm leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-12">
        <div className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600">Competencies</div>
        <div className="col-span-3">
          <div className="flex flex-wrap gap-y-2 gap-x-4 text-sm font-medium text-slate-500">
            {skills.technical.map((s, i) => (
              <span key={i} className="after:content-['•'] after:ml-4 last:after:content-['']">{s}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="resume-container w-[210mm] h-[297mm] overflow-hidden transform scale-[0.35] sm:scale-[0.5] md:scale-[0.7] lg:scale-100 origin-top bg-white border border-slate-200">
      {templateId === 'classic' && renderClassic()}
      {templateId === 'modern' && renderModern()}
      {templateId === 'minimal' && renderMinimal()}
    </div>
  );
};

export default Preview;
