import React from 'react';
import { SKILLS } from '../../constants';
import { Cpu, Monitor, Award } from 'lucide-react';

export const SystemInfo: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-[#f0f0f0] text-gray-800 font-sans text-sm">
      <div className="p-6 bg-white border-b border-gray-300 flex items-start space-x-4">
         <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center border-4 border-gray-100 shadow-inner">
            <Monitor size={40} className="text-blue-600" />
         </div>
         <div>
            <h1 className="text-xl text-blue-700 mb-1">View basic information about your developer</h1>
            <p className="text-gray-500">Windows Vista Ultimate - Nathnael Edition</p>
            <p className="text-gray-500 mt-2">Copyright © 2024 Nathnael Demeke. All rights reserved.</p>
         </div>
         <div className="ml-auto">
             <img src="https://picsum.photos/80/80" alt="logo" className="opacity-50 grayscale" />
         </div>
      </div>

      <div className="p-6 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                  <h3 className="font-bold text-gray-700 border-b border-gray-300 pb-1">System</h3>
                  <div className="grid grid-cols-[100px_1fr] gap-y-2 text-gray-600">
                      <div>Manufacturer:</div>
                      <div>Nathnael Demeke Industries</div>
                      
                      <div>Rating:</div>
                      <div className="flex items-center">
                          <span className="font-bold text-blue-900 mr-2">5.0</span>
                          <div className="flex space-x-0.5">
                                {[1,2,3,4,5].map(i => <Award key={i} size={12} className="text-blue-600 fill-current" />)}
                          </div>
                          <span className="text-xs ml-2 text-gray-400">Windows Experience Index</span>
                      </div>

                      <div>Processor:</div>
                      <div>Human Brain (Neural Net v1.0) @ High Frequency</div>

                      <div>Memory (RAM):</div>
                      <div>Unlimited Learning Capacity</div>

                      <div>System type:</div>
                      <div>Full Stack Operating System</div>
                  </div>
              </div>

              <div className="space-y-4">
                   <h3 className="font-bold text-gray-700 border-b border-gray-300 pb-1">Tech Stack (Installed Software)</h3>
                   <div className="space-y-3">
                       {SKILLS.map((skill, idx) => (
                           <div key={idx} className="bg-white p-3 border border-gray-300 rounded shadow-sm">
                               <div className="flex items-center mb-2">
                                   <Cpu size={16} className="mr-2 text-blue-500" />
                                   <span className="font-bold text-gray-700">{skill.category}</span>
                               </div>
                               <div className="flex flex-wrap gap-1">
                                   {skill.items.map((item, i) => (
                                       <span key={i} className="text-xs bg-gray-100 border border-gray-200 px-1.5 py-0.5 rounded text-gray-600">
                                           {item}
                                       </span>
                                   ))}
                               </div>
                           </div>
                       ))}
                   </div>
              </div>
          </div>
      </div>
    </div>
  );
};
