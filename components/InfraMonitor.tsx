import React, { useState } from 'react';
import { MOCK_INFRA } from '../constants';
import { InfraAsset } from '../types';
import { MapPin, BatteryCharging, Droplets, School, Activity, X, Info, AlertTriangle, CheckCircle, Download } from 'lucide-react';

const InfraMonitor: React.FC = () => {
    const [selectedAsset, setSelectedAsset] = useState<InfraAsset | null>(null);

    const getIcon = (type: string) => {
        switch(type) {
            case 'School': return School;
            case 'Water Source': return Droplets;
            case 'Streetlight': return BatteryCharging;
            case 'Health Center': return Activity;
            default: return MapPin;
        }
    };

    const getStatusColor = (status: string) => {
        switch(status) {
            case 'Functional': return 'text-green-600 bg-green-50 border-green-200';
            case 'Needs Repair': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
            case 'Critical': return 'text-red-600 bg-red-50 border-red-200';
            default: return 'text-slate-600';
        }
    };

    const getPinColor = (status: string) => {
        switch(status) {
            case 'Functional': return 'bg-green-500 text-white';
            case 'Needs Repair': return 'bg-yellow-500 text-white';
            case 'Critical': return 'bg-red-500 text-white';
            default: return 'bg-slate-500 text-white';
        }
    };

    const handleDownloadReport = () => {
        const headers = ['Asset ID', 'Type', 'Status', 'Location', 'Last Inspected', 'Coordinates (X,Y)'];
        const rows = MOCK_INFRA.map(asset => [
            asset.id,
            asset.type,
            asset.status,
            `"${asset.location}"`,
            asset.lastInspected,
            `"${asset.coordinates.x},${asset.coordinates.y}"`
        ]);

        const csvContent = [
            headers.join(','),
            ...rows.map(row => row.join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', `village_infra_report_${new Date().toISOString().split('T')[0]}.csv`);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    const VillageMapBackground = () => (
        <svg width="100%" height="100%" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 w-full h-full opacity-20 pointer-events-none select-none">
            <rect width="400" height="300" fill="#e2e8f0" />
            {/* Roads */}
            <path d="M0 150 Q 100 120 200 150 T 400 150" stroke="white" strokeWidth="15" fill="none" />
            <path d="M200 0 Q 180 100 200 150 T 200 300" stroke="white" strokeWidth="15" fill="none" />
            <path d="M50 50 L 150 50 L 150 150" stroke="white" strokeWidth="10" fill="none" />
            <path d="M250 200 L 350 250" stroke="white" strokeWidth="10" fill="none" />
            {/* Water body */}
            <path d="M280 50 Q 320 20 360 50 T 350 100 T 280 80 Z" fill="#bfdbfe" />
            {/* Parks/Greenery */}
            <rect x="50" y="200" width="100" height="80" fill="#dcfce7" rx="10" />
            <rect x="300" y="20" width="80" height="60" fill="#dcfce7" rx="5" />
        </svg>
    );

    return (
        <div className="space-y-6 h-full flex flex-col">
             <div className="flex justify-between items-end flex-shrink-0">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Infrastructure Monitor</h2>
                    <p className="text-slate-500">Real-time interactive map of village assets.</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                    <button 
                        onClick={handleDownloadReport}
                        className="flex items-center space-x-2 bg-white text-slate-700 border border-slate-300 px-3 py-1.5 rounded-md text-sm font-medium hover:bg-slate-50 hover:text-orange-600 shadow-sm transition-colors"
                    >
                        <Download size={16} />
                        <span>Download Report</span>
                    </button>
                    <div className="text-xs text-slate-400">
                        Last updated: Today, 10:00 AM
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-[500px]">
                {/* Interactive Map View */}
                <div className="lg:col-span-2 bg-slate-100 rounded-xl shadow-inner border border-slate-300 relative overflow-hidden group">
                    <VillageMapBackground />
                    
                    {/* Map Labels */}
                    <div className="absolute top-4 left-4 text-xs font-bold text-slate-400 uppercase tracking-widest pointer-events-none">
                        Village Map
                    </div>

                    {/* Asset Markers */}
                    {MOCK_INFRA.map((asset) => {
                        const Icon = getIcon(asset.type);
                        const isSelected = selectedAsset?.id === asset.id;
                        return (
                            <button
                                key={asset.id}
                                onClick={() => setSelectedAsset(asset)}
                                className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
                                    isSelected ? 'scale-125 z-20' : 'scale-100 hover:scale-110 z-10'
                                }`}
                                style={{ left: `${asset.coordinates.x}%`, top: `${asset.coordinates.y}%` }}
                            >
                                <div className={`p-2 rounded-full shadow-lg border-2 border-white ${getPinColor(asset.status)}`}>
                                    <Icon size={isSelected ? 20 : 16} />
                                </div>
                                {isSelected && (
                                    <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-white transform rotate-45 border-r border-b border-slate-200"></div>
                                )}
                            </button>
                        );
                    })}

                    {/* Floating Details Card */}
                    {selectedAsset && (
                         <div className="absolute bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-72 bg-white p-4 rounded-xl shadow-xl border border-slate-100 z-30 animate-in fade-in slide-in-from-bottom-4">
                            <div className="flex justify-between items-start mb-3">
                                <div className="flex items-center space-x-2">
                                    <div className={`p-1.5 rounded-lg ${getStatusColor(selectedAsset.status)} bg-opacity-20`}>
                                        {React.createElement(getIcon(selectedAsset.type), { size: 18 })}
                                    </div>
                                    <h4 className="font-bold text-slate-800">{selectedAsset.type}</h4>
                                </div>
                                <button onClick={() => setSelectedAsset(null)} className="text-slate-400 hover:text-slate-600">
                                    <X size={18} />
                                </button>
                            </div>
                            
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between border-b border-slate-50 pb-2">
                                    <span className="text-slate-500">Status</span>
                                    <span className={`font-semibold ${
                                        selectedAsset.status === 'Functional' ? 'text-green-600' : 
                                        selectedAsset.status === 'Needs Repair' ? 'text-yellow-600' : 'text-red-600'
                                    }`}>{selectedAsset.status}</span>
                                </div>
                                <div className="flex justify-between border-b border-slate-50 pb-2">
                                    <span className="text-slate-500">Location</span>
                                    <span className="text-slate-800">{selectedAsset.location}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500">Inspected</span>
                                    <span className="text-slate-800">{selectedAsset.lastInspected}</span>
                                </div>
                            </div>
                            
                            <button className="w-full mt-4 bg-slate-900 text-white py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors flex items-center justify-center">
                                View Full Report
                            </button>
                         </div>
                    )}
                </div>

                {/* Asset List Side Panel */}
                <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                        <h3 className="font-semibold text-slate-700">All Assets ({MOCK_INFRA.length})</h3>
                        <div className="flex space-x-1">
                            <span className="w-2 h-2 rounded-full bg-green-500" title="Functional"></span>
                            <span className="w-2 h-2 rounded-full bg-yellow-500" title="Needs Repair"></span>
                            <span className="w-2 h-2 rounded-full bg-red-500" title="Critical"></span>
                        </div>
                    </div>
                    
                    {MOCK_INFRA.map((asset) => {
                        const Icon = getIcon(asset.type);
                        const isSelected = selectedAsset?.id === asset.id;
                        return (
                            <div 
                                key={asset.id} 
                                onClick={() => setSelectedAsset(asset)}
                                className={`p-4 rounded-lg shadow-sm border cursor-pointer transition-all duration-200 ${
                                    isSelected 
                                    ? 'bg-orange-50 border-orange-200 ring-1 ring-orange-200' 
                                    : 'bg-white border-slate-100 hover:border-orange-100 hover:shadow-md'
                                }`}
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center space-x-3">
                                        <div className={`p-2 rounded-full ${isSelected ? 'bg-white text-orange-600' : 'bg-slate-100 text-slate-600'}`}>
                                            <Icon size={18} />
                                        </div>
                                        <div>
                                            <h4 className={`font-semibold ${isSelected ? 'text-orange-900' : 'text-slate-800'}`}>{asset.type}</h4>
                                            <p className="text-xs text-slate-500 flex items-center">
                                                <MapPin size={10} className="mr-1" /> {asset.location}
                                            </p>
                                        </div>
                                    </div>
                                    {isSelected && <CheckCircle size={16} className="text-orange-500" />}
                                </div>
                                <div className="flex items-center justify-between mt-2">
                                     <span className={`text-xs px-2 py-0.5 rounded-full font-medium border ${getStatusColor(asset.status)}`}>
                                        {asset.status}
                                     </span>
                                     <span className="text-xs text-slate-400">ID: {asset.id}</span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default InfraMonitor;