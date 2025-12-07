import React, { useState } from 'react';
import { Menu, X, Home, FileText, AlertTriangle, Users, BarChart2, MessageSquare, Settings } from 'lucide-react';
import { LANGUAGES } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onNavigate: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, onNavigate }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [lang, setLang] = useState('en');

  const navItems = [
    { id: 'dashboard', label: 'Village Dashboard', icon: Home },
    { id: 'grievance', label: 'Grievance Portal', icon: AlertTriangle },
    { id: 'schemes', label: 'Scheme Finder', icon: Users },
    { id: 'services', label: 'Service Hub', icon: FileText },
    { id: 'infra', label: 'Infra Monitor', icon: BarChart2 },
    { id: 'chatbot', label: 'Gram Sahayak AI', icon: MessageSquare },
  ];

  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-slate-900 text-white transform transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-slate-700">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center font-bold">GS</div>
            <span className="text-xl font-bold tracking-tight">GramSwaraj</span>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden">
            <X size={24} />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                setIsSidebarOpen(false);
              }}
              className={`flex items-center space-x-3 w-full p-3 rounded-lg transition-colors ${
                activeTab === item.id 
                  ? 'bg-orange-600 text-white shadow-md' 
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-slate-800">
          <div className="flex items-center space-x-3 text-slate-400 text-sm">
            <Settings size={16} />
            <span>Mathura District, UP</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm z-10 p-4 flex justify-between items-center">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-md"
          >
            <Menu size={24} />
          </button>
          
          <h2 className="text-xl font-semibold text-slate-800 ml-2 lg:ml-0">
            {navItems.find(i => i.id === activeTab)?.label}
          </h2>

          <div className="flex items-center space-x-4">
             <select 
               value={lang} 
               onChange={(e) => setLang(e.target.value)}
               className="bg-slate-100 border-none text-sm rounded-md px-3 py-1.5 focus:ring-2 focus:ring-orange-500"
             >
               {LANGUAGES.map(l => (
                 <option key={l.code} value={l.code}>{l.name}</option>
               ))}
             </select>
             <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold border border-orange-200">
               JD
             </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 pb-24 lg:pb-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
