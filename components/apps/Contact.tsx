import React from 'react';
import { Mail, Send, User, MapPin } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-[#f3f3f3] text-gray-800 font-sans">
       <div className="bg-[#e3eaf2] border-b border-[#a0a0a0] p-2 flex items-center space-x-3">
          <div className="bg-orange-500 p-2 rounded shadow-sm">
             <Mail className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#444]">Contact Me</h1>
            <p className="text-xs text-gray-500">Send a message to Nathnael</p>
          </div>
       </div>

       <div className="flex-1 p-6 overflow-auto">
          <div className="bg-white border border-[#c5c5c5] shadow-sm p-4 max-w-2xl mx-auto">
              <div className="flex items-center space-x-4 mb-6 border-b border-gray-200 pb-4">
                 <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                    <User size={32} className="text-gray-400" />
                 </div>
                 <div>
                    <h2 className="text-xl font-bold">Nathnael Demeke</h2>
                    <div className="flex items-center text-gray-500 text-sm mt-1">
                       <MapPin size={14} className="mr-1" /> Internet, Worldwide
                    </div>
                    <div className="text-blue-600 text-sm mt-1 underline cursor-pointer">
                       nathnael@example.com
                    </div>
                 </div>
              </div>

              <form className="space-y-4">
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-xs font-bold text-gray-600 mb-1">First Name</label>
                       <input type="text" className="w-full border border-gray-300 p-1.5 text-sm focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-200" />
                    </div>
                    <div>
                       <label className="block text-xs font-bold text-gray-600 mb-1">Last Name</label>
                       <input type="text" className="w-full border border-gray-300 p-1.5 text-sm focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-200" />
                    </div>
                 </div>
                 
                 <div>
                    <label className="block text-xs font-bold text-gray-600 mb-1">Subject</label>
                    <input type="text" className="w-full border border-gray-300 p-1.5 text-sm focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-200" />
                 </div>

                 <div>
                    <label className="block text-xs font-bold text-gray-600 mb-1">Message</label>
                    <textarea rows={6} className="w-full border border-gray-300 p-1.5 text-sm focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-200"></textarea>
                 </div>

                 <div className="flex justify-end pt-2">
                    <button type="button" className="bg-[#e3eaf2] hover:bg-[#d2deeb] text-gray-700 border border-[#8daacd] px-4 py-1.5 rounded text-sm flex items-center transition-colors">
                       <Send size={14} className="mr-2" /> Send Message
                    </button>
                 </div>
              </form>
          </div>
       </div>
    </div>
  );
};
