import React from 'react';
import { FileText, UserCheck, CreditCard, Activity, LandPlot } from 'lucide-react';

const ServiceHub: React.FC = () => {
    const services = [
        { title: "Caste Certificate", desc: "Apply for Jati Praman Patra", icon: FileText, color: "bg-blue-500" },
        { title: "Income Certificate", desc: "Apply for Aay Praman Patra", icon: CreditCard, color: "bg-green-500" },
        { title: "Domicile Certificate", desc: "Niwas Praman Patra", icon: UserCheck, color: "bg-purple-500" },
        { title: "Bhulekh (Land Records)", desc: "View Khatauni/Khasra", icon: LandPlot, color: "bg-yellow-600" },
        { title: "Ayushman Card", desc: "Check Health Card Status", icon: Activity, color: "bg-red-500" },
    ];

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-800">Digital Seva Kendra</h2>
            <p className="text-slate-500">Access Uttar Pradesh eDistrict services directly.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((s, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow cursor-pointer group">
                        <div className="flex items-center space-x-4">
                            <div className={`p-4 rounded-full text-white ${s.color} group-hover:scale-110 transition-transform`}>
                                <s.icon size={24} />
                            </div>
                            <div>
                                <h3 className="font-semibold text-slate-800">{s.title}</h3>
                                <p className="text-sm text-slate-500">{s.desc}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-orange-50 p-6 rounded-xl border border-orange-100 mt-8">
                <h3 className="text-lg font-semibold text-orange-800 mb-2">Need help applying?</h3>
                <p className="text-orange-700 mb-4">You can visit the Village Panchayat Bhavan every Tuesday from 10 AM to 2 PM for assisted filing.</p>
                <button className="bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-700 text-sm font-medium">
                    Find Nearest Center
                </button>
            </div>
        </div>
    );
};

export default ServiceHub;
