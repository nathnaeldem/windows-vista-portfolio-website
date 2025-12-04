import React from 'react';

export const Notepad: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-white text-gray-900 font-mono text-sm">
      <div className="flex space-x-2 p-1 border-b border-gray-200 bg-gray-50 text-xs">
        <span className="hover:bg-blue-100 px-2 cursor-pointer">File</span>
        <span className="hover:bg-blue-100 px-2 cursor-pointer">Edit</span>
        <span className="hover:bg-blue-100 px-2 cursor-pointer">Format</span>
        <span className="hover:bg-blue-100 px-2 cursor-pointer">View</span>
        <span className="hover:bg-blue-100 px-2 cursor-pointer">Help</span>
      </div>
      <div className="p-4 overflow-auto flex-1 outline-none whitespace-pre-wrap">
        <h1 className="text-xl font-bold mb-4">About Nathnael Demeke</h1>
        
        <p className="mb-4">
          Hello! I am a passionate Full Stack Developer with a knack for building robust and scalable web applications. 
          I love turning complex problems into simple, beautiful, and intuitive interface designs.
        </p>

        <p className="mb-4">
          With over 5 years of experience in the software industry, I have worked on a diverse range of projects from 
          small business websites to large-scale enterprise systems. My expertise spans across the entire stack, 
          from designing responsive frontends to architecting secure backends.
        </p>

        <p className="mb-4">
          Currently open to new opportunities and interesting collaborations.
        </p>

        <p className="mt-8 text-gray-500">
          Last updated: {new Date().toLocaleDateString()}
        </p>
      </div>
    </div>
  );
};
