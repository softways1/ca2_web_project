import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { publicAPI } from '../services/api';

const DiseaseDetail = () => {
    const { id } = useParams();
    const [disease, setDisease] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDisease();
    }, [id]);

    const loadDisease = async () => {
        try {
            const response = await publicAPI.getDisease(id);
            setDisease(response.data);
        } catch (error) {
            console.error('Error loading disease:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="text-center py-10">Loading...</div>;
    }

    if (!disease) {
        return <div className="text-center py-10">Disease not found</div>;
    }

    return (
        <div className="container mx-auto p-8">
            <Link to="/" className="text-blue-600 hover:underline">← Back to Dashboard</Link>
            
            <div className="bg-white rounded-[2.5rem] shadow-xl p-10 mt-6 border border-blue-50">
                <h1 className="text-4xl font-black text-blue-900 mb-4">{disease.name}</h1>
                
                <div className="space-y-6">
                    <section>
                        <h3 className="text-xl font-bold text-blue-800">Description</h3>
                        <p className="text-gray-600 leading-relaxed">{disease.description}</p>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold text-blue-800">Symptoms</h3>
                        <p className="text-gray-600 leading-relaxed">{disease.symptoms}</p>
                    </section>

                    <section className="bg-blue-50 p-6 rounded-2xl">
                        <h3 className="text-xl font-bold text-blue-900">Next Steps & Recommendations</h3>
                        <p className="text-blue-800 leading-relaxed">{disease.nextSteps}</p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default DiseaseDetail;





