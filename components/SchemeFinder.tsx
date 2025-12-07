import React, { useState } from 'react';
import { checkSchemeEligibility } from '../services/geminiService';
import { Loader2, Check, ExternalLink } from 'lucide-react';

interface SchemeResult {
    schemeName: string;
    probability: string;
    reason: string;
}

const SchemeFinder: React.FC = () => {
  const [formData, setFormData] = useState({
    age: '',
    gender: 'Male',
    caste: 'General',
    income: '',
    occupation: 'Farmer',
    landHolding: '',
    disability: 'No',
  });
  const [results, setResults] = useState<SchemeResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSearched(true);
    setResults([]);

    const profileString = `
      Age: ${formData.age}, Gender: ${formData.gender}, 
      Caste Category: ${formData.caste}, Annual Income: ₹${formData.income}, 
      Occupation: ${formData.occupation}, Land Holding: ${formData.landHolding} acres,
      Disability: ${formData.disability}
    `;

    try {
        const jsonStr = await checkSchemeEligibility(profileString);
        const parsed = JSON.parse(jsonStr);
        setResults(parsed);
    } catch (e) {
        console.error("Failed to parse scheme results", e);
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-800">Scheme Eligibility Finder</h2>
            <p className="text-slate-500">Enter your details to find Government schemes tailored for you.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Form Section */}
            <div className="md:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-fit">
                <h3 className="font-semibold text-slate-800 mb-4 border-b pb-2">Your Profile</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="text-xs font-semibold text-slate-500 uppercase">Age</label>
                        <input name="age" type="number" value={formData.age} onChange={handleChange} className="w-full p-2 border rounded text-sm mt-1" placeholder="e.g. 45" required />
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-500 uppercase">Gender</label>
                        <select name="gender" value={formData.gender} onChange={handleChange} className="w-full p-2 border rounded text-sm mt-1">
                            <option>Male</option>
                            <option>Female</option>
                            <option>Other</option>
                        </select>
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-500 uppercase">Annual Income (₹)</label>
                        <input name="income" type="number" value={formData.income} onChange={handleChange} className="w-full p-2 border rounded text-sm mt-1" placeholder="e.g. 50000" required />
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-500 uppercase">Occupation</label>
                        <select name="occupation" value={formData.occupation} onChange={handleChange} className="w-full p-2 border rounded text-sm mt-1">
                            <option>Farmer</option>
                            <option>Laborer</option>
                            <option>Student</option>
                            <option>Unemployed</option>
                            <option>Small Business</option>
                        </select>
                    </div>
                    {formData.occupation === 'Farmer' && (
                         <div>
                            <label className="text-xs font-semibold text-slate-500 uppercase">Land Holding (Acres)</label>
                            <input name="landHolding" type="number" step="0.1" value={formData.landHolding} onChange={handleChange} className="w-full p-2 border rounded text-sm mt-1" />
                        </div>
                    )}
                    <button type="submit" disabled={loading} className="w-full bg-orange-600 text-white py-2 rounded font-medium hover:bg-orange-700 disabled:opacity-70 mt-4 flex items-center justify-center">
                        {loading ? <Loader2 className="animate-spin" size={18} /> : 'Check Eligibility'}
                    </button>
                </form>
            </div>

            {/* Results Section */}
            <div className="md:col-span-2">
                {!searched && (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400 p-10 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                        <Check size={48} className="mb-2 opacity-20" />
                        <p>Fill the form to see eligible schemes here.</p>
                    </div>
                )}

                {loading && (
                    <div className="h-64 flex flex-col items-center justify-center">
                        <Loader2 className="animate-spin text-orange-600 mb-2" size={32} />
                        <p className="text-slate-500 animate-pulse">Analyzing 50+ State and Central schemes...</p>
                    </div>
                )}

                {!loading && searched && results.length === 0 && (
                     <div className="p-6 bg-yellow-50 text-yellow-800 rounded-xl border border-yellow-200">
                        No specific schemes found with high probability. Try updating your details.
                     </div>
                )}

                {!loading && results.length > 0 && (
                    <div className="space-y-4">
                        {results.map((scheme, idx) => (
                            <div key={idx} className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center space-x-2 mb-2">
                                        <h3 className="text-lg font-bold text-slate-800">{scheme.schemeName}</h3>
                                        <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                                            scheme.probability === 'High' ? 'bg-green-100 text-green-700' :
                                            scheme.probability === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-slate-100 text-slate-600'
                                        }`}>
                                            {scheme.probability} Chance
                                        </span>
                                    </div>
                                    <p className="text-slate-600 text-sm mb-3">{scheme.reason}</p>
                                </div>
                                <div className="mt-3 sm:mt-0 sm:ml-4 flex-shrink-0">
                                    <button className="flex items-center text-orange-600 text-sm font-medium hover:underline">
                                        Apply Now <ExternalLink size={14} className="ml-1" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    </div>
  );
};

export default SchemeFinder;
