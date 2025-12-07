import React, { useState } from 'react';
import { MOCK_GRIEVANCES } from '../constants';
import { Grievance, GrievanceStatus } from '../types';
import { analyzeGrievance } from '../services/geminiService';
import { MapPin, Camera, Loader2, CheckCircle } from 'lucide-react';

const GrievancePortal: React.FC = () => {
  const [grievances, setGrievances] = useState<Grievance[]>(MOCK_GRIEVANCES);
  const [showForm, setShowForm] = useState(false);
  
  // Form State
  const [desc, setDesc] = useState('');
  const [location, setLocation] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<{category: string, priority: string} | null>(null);

  const handleAnalyze = async () => {
    if (!desc) return;
    setIsAnalyzing(true);
    const result = await analyzeGrievance(desc);
    setAnalysisResult(result);
    setIsAnalyzing(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc || !location) return;

    const newGrievance: Grievance = {
      id: `GR-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000)}`,
      category: analysisResult?.category || 'General',
      description: desc,
      location: location,
      status: GrievanceStatus.PENDING,
      dateFiled: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
    };

    setGrievances([newGrievance, ...grievances]);
    setShowForm(false);
    setDesc('');
    setLocation('');
    setAnalysisResult(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Public Grievances</h2>
          <p className="text-slate-500">Report issues related to water, electricity, roads, etc.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 shadow-sm transition-colors"
        >
          {showForm ? 'Cancel Report' : '+ New Complaint'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-xl shadow-md border border-orange-100 animate-in fade-in slide-in-from-top-4">
          <h3 className="text-lg font-semibold mb-4 text-slate-800">File a New Complaint</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Issue Description</label>
              <textarea 
                className="w-full p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                rows={3}
                placeholder="Describe the problem in detail (e.g., 'Handpump broken near school')"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                onBlur={handleAnalyze} // Trigger AI analysis on blur
              />
              {isAnalyzing && (
                <div className="text-sm text-blue-600 mt-1 flex items-center">
                  <Loader2 size={14} className="animate-spin mr-1" /> Analyzing urgency...
                </div>
              )}
              {analysisResult && !isAnalyzing && (
                <div className="mt-2 p-2 bg-blue-50 text-blue-800 text-sm rounded flex items-center space-x-2">
                  <CheckCircle size={14} />
                  <span>Category detected: <strong>{analysisResult.category}</strong></span>
                  <span className="px-2 py-0.5 bg-blue-200 rounded-full text-xs">Priority: {analysisResult.priority}</span>
                </div>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
              <div className="flex items-center space-x-2">
                <div className="relative flex-1">
                    <MapPin className="absolute left-3 top-3 text-slate-400" size={18} />
                    <input 
                      type="text"
                      className="w-full pl-10 p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Ward No, Landmark"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                </div>
                <button type="button" className="p-3 border border-slate-300 rounded-md text-slate-600 hover:bg-slate-50" title="Use GPS">
                    <MapPin size={20} />
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Upload Photo (Optional)</label>
              <div className="border-2 border-dashed border-slate-300 rounded-md p-6 text-center hover:bg-slate-50 transition-colors">
                <input type="file" className="hidden" id="complaint-file" accept="image/*" />
                <label htmlFor="complaint-file" className="cursor-pointer flex flex-col items-center justify-center text-slate-500">
                    <Camera size={24} className="mb-2" />
                    <span className="text-sm">Click to capture or upload photo</span>
                </label>
              </div>
            </div>

            <div className="pt-2">
              <button 
                type="submit" 
                className="w-full bg-orange-600 text-white py-3 rounded-md hover:bg-orange-700 font-medium shadow-sm"
                disabled={!desc || !location}
              >
                Submit Complaint
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Grievance List */}
      <div className="grid gap-4">
        {grievances.map((g) => (
          <div key={g.id} className="bg-white p-5 rounded-lg shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                    <span className="text-xs font-mono text-slate-400">#{g.id}</span>
                    <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-xs font-semibold">{g.category}</span>
                </div>
                <h3 className="text-slate-900 font-medium">{g.description}</h3>
                <p className="text-sm text-slate-500 flex items-center mt-1">
                    <MapPin size={14} className="mr-1" /> {g.location}
                </p>
              </div>
              <div className="text-right">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                    g.status === GrievanceStatus.RESOLVED ? 'bg-green-100 text-green-700' :
                    g.status === GrievanceStatus.IN_PROGRESS ? 'bg-blue-100 text-blue-700' :
                    g.status === GrievanceStatus.ESCALATED ? 'bg-red-100 text-red-700' :
                    'bg-yellow-100 text-yellow-700'
                }`}>
                    {g.status}
                </span>
                <p className="text-xs text-slate-400 mt-2">{g.dateFiled}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GrievancePortal;
