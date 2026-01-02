import { useEffect, useState } from 'react';
import { publicAPI } from '../services/api';

const Resources = () => {
    const [hospitals, setHospitals] = useState([]);
    const [cityFilter, setCityFilter] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadResources();
    }, [cityFilter]);

    const loadResources = async () => {
        setLoading(true);
        try {
            const response = await publicAPI.getResources(cityFilter || undefined);
            setHospitals(response.data);
        } catch (error) {
            console.error('Error loading resources:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl font-black text-blue-900 mb-8 text-center">Healthcare Resources</h1>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">
                <label className="block text-sm font-bold text-gray-700 mb-2">
                    Filter by City
                </label>
                <input
                    type="text"
                    value={cityFilter}
                    onChange={(e) => setCityFilter(e.target.value)}
                    placeholder="Enter city name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            {loading ? (
                <div className="text-center py-10">Loading...</div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {hospitals.map(hospital => (
                        <div key={hospital._id} className="bg-white p-6 rounded-2xl shadow-lg border border-blue-50">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-xl font-black text-blue-900">{hospital.name}</h3>
                                <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-bold">
                                    {hospital.type}
                                </span>
                            </div>
                            {hospital.city && (
                                <p className="text-sm text-gray-600 mb-2">📍 {hospital.city}</p>
                            )}
                            {hospital.address && (
                                <p className="text-sm text-gray-600 mb-2">{hospital.address}</p>
                            )}
                            {hospital.contact && (
                                <p className="text-sm text-blue-600 font-semibold">📞 {hospital.contact}</p>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {!loading && hospitals.length === 0 && (
                <div className="text-center py-10 text-gray-500">
                    No resources found. Try a different city filter.
                </div>
            )}
        </div>
    );
};

export default Resources;





