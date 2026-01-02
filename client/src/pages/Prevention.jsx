import { useEffect, useState } from 'react';
import { publicAPI } from '../services/api';

const Prevention = () => {
    const [tips, setTips] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadPrevention();
    }, []);

    const loadPrevention = async () => {
        try {
            const response = await publicAPI.getPrevention();
            setTips(response.data);
        } catch (error) {
            console.error('Error loading prevention tips:', error);
        } finally {
            setLoading(false);
        }
    };

    const getCategoryColor = (category) => {
        const colors = {
            'Hygiene': 'bg-blue-100 text-blue-600',
            'Vaccination': 'bg-green-100 text-green-600',
            'Lifestyle': 'bg-purple-100 text-purple-600',
            'Environment': 'bg-orange-100 text-orange-600'
        };
        return colors[category] || 'bg-gray-100 text-gray-600';
    };

    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl font-black text-blue-900 mb-8 text-center">Prevention Tips</h1>
            
            {loading ? (
                <div className="text-center py-10">Loading...</div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {tips.map(tip => (
                        <div key={tip._id} className="bg-white p-6 rounded-2xl shadow-lg border border-blue-50">
                            <div className="flex items-center justify-between mb-4">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${getCategoryColor(tip.category)}`}>
                                    {tip.category}
                                </span>
                            </div>
                            <h3 className="text-xl font-black text-blue-900 mb-3">{tip.title}</h3>
                            <p className="text-gray-600 leading-relaxed">{tip.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {!loading && tips.length === 0 && (
                <div className="text-center py-10 text-gray-500">
                    No prevention tips available at this time.
                </div>
            )}
        </div>
    );
};

export default Prevention;





