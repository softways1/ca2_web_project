import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { adminAPI } from '../../services/api';

const ManageList = () => {
    const navigate = useNavigate();
    const [diseases, setDiseases] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDiseases();
    }, []);

    const loadDiseases = async () => {
        try {
            const response = await adminAPI.getPublishedDiseases();
            setDiseases(response.data);
        } catch (error) {
            console.error('Error loading diseases:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Permanently remove this from the website?')) return;
        try {
            await adminAPI.deleteDisease(id);
            loadDiseases();
        } catch (error) {
            console.error('Error deleting:', error);
            alert('Failed to delete');
        }
    };

    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-10">
                <h2 className="text-3xl font-black text-blue-900">Manage Published Diseases</h2>
                <Link to="/admin/dashboard" className="text-blue-600 font-bold hover:underline">← Back to Dashboard</Link>
            </div>

            {loading ? (
                <div className="text-center py-10">Loading...</div>
            ) : (
                <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-blue-50">
                    <table className="w-full text-left">
                        <thead className="bg-blue-50 text-blue-900 font-bold">
                            <tr>
                                <th className="px-8 py-4">Live Disease</th>
                                <th className="px-8 py-4 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-blue-50">
                            {diseases.map(disease => (
                                <tr key={disease._id} className="hover:bg-blue-50 transition">
                                    <td className="px-8 py-6 font-bold text-blue-900">
                                        {disease.name}
                                        <span className="ml-2 bg-green-100 text-green-700 text-[10px] uppercase px-2 py-0.5 rounded-full">Live</span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex justify-center gap-4">
                                            <button
                                                onClick={() => navigate(`/admin/edit-disease/${disease._id}`)}
                                                className="text-blue-400 font-bold text-sm hover:text-blue-600 transition"
                                            >
                                                Update
                                            </button>
                                            <button
                                                onClick={() => handleDelete(disease._id)}
                                                className="text-red-400 font-bold text-sm hover:text-red-600 transition"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default ManageList;





