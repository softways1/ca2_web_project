import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { publicAPI } from '../services/api';

const NewDisease = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        symptoms: '',
        nextSteps: ''
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await publicAPI.reportDisease(formData);
            alert('Submitted! Waiting for Admin approval.');
            navigate('/');
        } catch (error) {
            console.error('Error submitting disease:', error);
            alert('Failed to submit. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto py-6 px-4">
            {/* Header Section */}
            <div className="text-center mb-6">
                <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800 mb-2">
                    Report New Disease
                </h1>
                <p className="text-gray-600 text-base max-w-2xl mx-auto">
                    Help keep the community informed by sharing accurate health information. Your submission will be reviewed by our medical team.
                </p>
            </div>
            
            {/* Form Card */}
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-blue-100">
                {/* Form Header Gradient */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
                    <h2 className="text-xl font-bold text-white">Disease Information</h2>
                    <p className="text-blue-100 text-xs mt-1">Please provide detailed information about the disease</p>
                </div>

                {/* Form Fields */}
                <div className="p-6 space-y-5">
                    {/* Disease Name */}
                    <div className="group">
                        <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                            </svg>
                            Disease Name
                            <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g., Dengue Fever, COVID-19"
                            className="w-full px-4 py-3 bg-blue-50 border-2 border-transparent rounded-xl focus:outline-none focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100 transition-all duration-200 text-gray-800 placeholder-gray-400"
                        />
                    </div>

                    {/* Description */}
                    <div className="group">
                        <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                            </svg>
                            Description
                            <span className="text-red-500">*</span>
                        </label>
                        <textarea
                            required
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            placeholder="Provide a detailed description of the disease, its causes, and general information..."
                            className="w-full px-4 py-3 bg-blue-50 border-2 border-transparent rounded-xl focus:outline-none focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100 transition-all duration-200 text-gray-800 placeholder-gray-400 resize-none"
                            rows="3"
                        />
                    </div>

                    {/* Symptoms */}
                    <div className="group">
                        <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                            </svg>
                            Symptoms
                            <span className="text-red-500">*</span>
                        </label>
                        <textarea
                            required
                            value={formData.symptoms}
                            onChange={(e) => setFormData({ ...formData, symptoms: e.target.value })}
                            placeholder="List the common symptoms (e.g., High fever, Severe headache, Joint and muscle pain, Nausea, Vomiting, Skin rash)"
                            className="w-full px-4 py-3 bg-blue-50 border-2 border-transparent rounded-xl focus:outline-none focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100 transition-all duration-200 text-gray-800 placeholder-gray-400 resize-none"
                            rows="3"
                        />
                    </div>

                    {/* Next Steps */}
                    <div className="group">
                        <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                            Next Steps & Recommendations
                            <span className="text-red-500">*</span>
                        </label>
                        <textarea
                            required
                            value={formData.nextSteps}
                            onChange={(e) => setFormData({ ...formData, nextSteps: e.target.value })}
                            placeholder="Provide recommendations and next steps (e.g., Consult a healthcare professional immediately, Stay hydrated, Rest adequately, Monitor symptoms closely)"
                            className="w-full px-4 py-3 bg-blue-50 border-2 border-transparent rounded-xl focus:outline-none focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100 transition-all duration-200 text-gray-800 placeholder-gray-400 resize-none"
                            rows="3"
                        />
                    </div>
                </div>

                {/* Submit Button Section */}
                <div className="px-6 pb-6 pt-3 bg-gray-50 border-t border-gray-200">
                    <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
                        <p className="text-xs text-gray-600 text-center sm:text-left">
                            <svg className="w-4 h-4 inline mr-1 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Your submission will be reviewed by our medical team before publication.
                        </p>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 min-w-[180px] text-sm"
                        >
                            {loading ? (
                                <>
                                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Submitting...
                                </>
                            ) : (
                                <>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    Submit for Review
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default NewDisease;



