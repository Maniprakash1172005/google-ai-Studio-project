
import { ResumeData } from './types';

export const INITIAL_RESUME_DATA: ResumeData = {
  personalInfo: {
    fullName: 'Alex Johnson',
    email: 'alex.j@university.edu',
    phone: '+1 (555) 000-1111',
    linkedin: 'linkedin.com/in/alexj',
    github: 'github.com/alexj-dev',
    location: 'San Francisco, CA',
    summary: 'Enthusiastic final-year Computer Science student with a strong foundation in full-stack development and machine learning. Proven track record of delivering academic projects and successful internship performance.',
  },
  education: [
    {
      id: '1',
      institution: 'State University of Technology',
      degree: 'B.S. in Computer Science',
      graduationDate: 'May 2024',
      gpa: '3.8/4.0',
    }
  ],
  experience: [
    {
      id: '1',
      company: 'TechCorp Solutions',
      position: 'Software Engineering Intern',
      startDate: 'June 2023',
      endDate: 'August 2023',
      description: 'Developed and maintained unit tests for a React-based dashboard. Collaborated with senior engineers to implement new UI components using Tailwind CSS.',
    }
  ],
  projects: [
    {
      id: '1',
      title: 'AI Study Assistant',
      technologies: 'React, Python, Gemini API',
      description: 'Built a web application that summarizes lecture notes and generates practice quizzes for students.',
      link: 'https://github.com/alexj/study-buddy'
    }
  ],
  skills: {
    technical: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'SQL', 'Git'],
    soft: ['Problem Solving', 'Team Collaboration', 'Effective Communication', 'Adaptability'],
  },
};
