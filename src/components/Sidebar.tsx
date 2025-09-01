import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Sidebar: React.FC = () => {
  return (
    <aside className="hidden lg:block lg:sticky lg:top-0 lg:self-start h-screen w-80 p-6">
      <div className="h-full rounded-2xl border border-gray-800/60 bg-dark-200/60 backdrop-blur-md p-6 flex flex-col items-center text-center">
        <div className="relative mb-6">
          <div className="h-24 w-24 rounded-2xl bg-dark-100 border border-gray-700 flex items-center justify-center text-3xl font-heading">SM</div>
        </div>
        <h1 className="text-2xl font-heading font-bold">Suraj Maurya</h1>
        <p className="text-gray-400 mt-1">Full Stack Java Developer</p>

        <div className="mt-6 flex items-center gap-3">
          <a href="https://github.com/" target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-dark-100 border border-gray-700 hover:border-primary-600 transition-colors">
            <Github className="h-5 w-5" />
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-dark-100 border border-gray-700 hover:border-primary-600 transition-colors">
            <Linkedin className="h-5 w-5" />
          </a>
          <a href="#contact" className="p-2 rounded-xl bg-dark-100 border border-gray-700 hover:border-primary-600 transition-colors">
            <Mail className="h-5 w-5" />
          </a>
        </div>

        <nav className="mt-8 w-full">
          <ul className="space-y-2 text-left">
            <li><a href="#about" className="block px-3 py-2 rounded-lg hover:bg-dark-100 border border-transparent hover:border-gray-700">About</a></li>
            <li><a href="#skills" className="block px-3 py-2 rounded-lg hover:bg-dark-100 border border-transparent hover:border-gray-700">Skills</a></li>
            <li><a href="#projects" className="block px-3 py-2 rounded-lg hover:bg-dark-100 border border-transparent hover:border-gray-700">Projects</a></li>
            <li><a href="#education" className="block px-3 py-2 rounded-lg hover:bg-dark-100 border border-transparent hover:border-gray-700">Education</a></li>
            <li><a href="#contact" className="block px-3 py-2 rounded-lg hover:bg-dark-100 border border-transparent hover:border-gray-700">Contact</a></li>
          </ul>
        </nav>

        <div className="mt-auto w-full pt-6">
          <a href="/resume.pdf" download className="btn-primary w-full inline-flex justify-center">Download Resume</a>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;


