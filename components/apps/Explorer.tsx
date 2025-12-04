import React from 'react';
import { PROJECTS } from '../../constants';
import { Folder, FileCode, HardDrive, ArrowLeft, ArrowRight, Search } from 'lucide-react';

export const Explorer: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-[#f0f9ff] text-gray-800 font-sans">
      {/* Address Bar */}
      <div className="bg-[#e4f0fc] p-2 flex items-center space-x-2 border-b border-[#bfdbff]">
        <div className="flex space-x-1 text-gray-500">
          <ArrowLeft size={16} />
          <ArrowRight size={16} />
        </div>
        <div className="flex-1 bg-white border border-[#7f9db9] flex items-center px-2 py-1 text-sm shadow-inner">
          <Folder size={14} className="mr-2 text-yellow-500" />
          <span>Computer &gt; Local Disk (C:) &gt; Users &gt; Nathnael &gt; Projects</span>
        </div>
        <div className="w-48 bg-white border border-[#7f9db9] flex items-center px-2 py-1 text-sm shadow-inner">
          <Search size={14} className="mr-2 text-gray-400" />
          <span className="text-gray-400">Search Projects</span>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-48 bg-[#f0f4fa] border-r border-[#bfdbff] p-2 text-sm hidden md:block">
          <div className="space-y-4">
            <div>
              <div className="flex items-center font-bold text-gray-700 mb-1">
                <span className="text-xs mr-1">▼</span> Favorite Links
              </div>
              <div className="pl-4 space-y-1 text-gray-600">
                <div className="flex items-center cursor-pointer hover:bg-[#e4f0fc] px-1 rounded">
                  <Folder size={14} className="mr-2 text-green-500" /> Documents
                </div>
                <div className="flex items-center cursor-pointer hover:bg-[#e4f0fc] px-1 rounded">
                  <Folder size={14} className="mr-2 text-blue-400" /> Pictures
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-center font-bold text-gray-700 mb-1">
                <span className="text-xs mr-1">▼</span> Folders
              </div>
              <div className="pl-4 space-y-1 text-gray-600">
                 <div className="flex items-center cursor-pointer hover:bg-[#e4f0fc] px-1 rounded">
                  <HardDrive size={14} className="mr-2 text-gray-500" /> Local Disk (C:)
                </div>
                <div className="flex items-center cursor-pointer bg-[#cfe4fe] border border-[#a6c8ef] px-1 rounded">
                  <Folder size={14} className="mr-2 text-yellow-500" /> Projects
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white p-4 overflow-auto">
          <div className="flex items-center border-b border-gray-200 pb-2 mb-4">
            <h2 className="text-gray-600 text-sm font-semibold">Name</h2>
            <div className="flex-1"></div>
            <h2 className="text-gray-600 text-sm font-semibold w-24">Date Modified</h2>
            <h2 className="text-gray-600 text-sm font-semibold w-24">Type</h2>
          </div>

          <div className="grid grid-cols-1 gap-1">
            {PROJECTS.map((project, index) => (
              <div key={index} className="group flex items-center p-2 hover:bg-[#e8f6fd] hover:border hover:border-[#b8d6fb] border border-transparent rounded cursor-pointer transition-colors">
                <FileCode size={32} className="text-blue-600 mr-3" />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-gray-900 truncate">{project.title}</h3>
                  <p className="text-xs text-gray-500 truncate">{project.description}</p>
                  <div className="flex gap-1 mt-1">
                    {project.tech.map(t => (
                        <span key={t} className="text-[10px] bg-gray-100 text-gray-600 px-1 rounded border border-gray-200">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="w-24 text-xs text-gray-500">{project.year}</div>
                <div className="w-24 text-xs text-gray-500">Project File</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Status Bar */}
      <div className="bg-[#f0f4fa] border-t border-[#d9d9d9] p-1 px-3 text-xs text-gray-600 flex justify-between">
        <span>{PROJECTS.length} items</span>
        <span>Offline Status: Online</span>
      </div>
    </div>
  );
};
