import { useState } from 'react';
import { Link } from 'react-router-dom';
import { publicAPI } from '../services/api';

const Symptoms = () => {
    const [userSymptoms, setUserSymptoms] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!userSymptoms.trim()) return;
        
        setLoading(true);
        try {
            const response = await publicAPI.searchSymptoms(userSymptoms);
            setResults(response.data);
        } catch (error) {
            console.error('Error searching symptoms:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-black text-blue-900 mb-8 text-center">Symptom Checker</h1>
            
            <form onSubmit={handleSearch} className="bg-white p-8 rounded-[2.5rem] shadow-xl mb-8">
                <div className="mb-6">
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                        Enter your symptoms
                    </label>
                    <input
                        type="text"
                        value={userSymptoms}
                        onChange={(e) => setUserSymptoms(e.target.value)}
                        placeholder="e.g., fever, headache, cough"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition disabled:opacity-50"
                >
                    {loading ? 'Searching...' : 'Check Symptoms'}
                </button>
            </form>

            {results.length > 0 && (
                <div className="space-y-4">
                    <h2 className="text-2xl font-bold text-blue-900 mb-4">Matching Diseases:</h2>
                    {results.map(disease => (
                        <div key={disease._id} className="bg-white p-6 rounded-2xl shadow-lg border border-blue-50">
                            <h3 className="text-xl font-black text-blue-900 mb-2">{disease.name}</h3>
                            <p className="text-sm text-gray-600 mb-4">{disease.description}</p>
                            <Link
                                to={`/disease/${disease._id}`}
                                className="inline-block bg-blue-600 text-white px-6 py-2 rounded-xl font-bold text-sm hover:bg-blue-700 transition"
                            >
                                View Details
                            </Link>
                        </div>
                    ))}
                </div>
            )}

            {results.length === 0 && userSymptoms && !loading && (
                <div className="bg-yellow-50 p-6 rounded-2xl border border-yellow-200 text-center">
                    <p className="text-gray-700">No matching diseases found. Please consult a healthcare professional.</p>
                </div>
            )}
        </div>
    );
};

export default Symptoms;





