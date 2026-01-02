import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminAPI } from '../../services/api';

const ApproveSubmissions = () => {
    const [diseases, setDiseases] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadPending();
    }, []);

    const loadPending = async () => {
        try {
            const response = await adminAPI.getPendingSubmissions();
            setDiseases(response.data);
        } catch (error) {
            console.error('Error loading pending:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleApprove = async (id) => {
        if (!window.confirm('Approve this submission?')) return;
        try {
            await adminAPI.publishDisease(id);
            loadPending();
        } catch (error) {
            console.error('Error approving:', error);
            alert('Failed to approve');
        }
    };

    const handleReject = async (id) => {
        if (!window.confirm('Reject this submission?')) return;
        try {
            await adminAPI.deleteDisease(id);
            loadPending();
        } catch (error) {
            console.error('Error rejecting:', error);
            alert('Failed to reject');
        }
    };

    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-10">
                <h2 className="text-3xl font-black text-blue-900">Pending Submissions</h2>
                <Link to="/admin/dashboard" className="text-blue-600 font-bold hover:underline">← Back to Dashboard</Link>
            </div>

            {loading ? (
                <div className="text-center py-10">Loading...</div>
            ) : (
                <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-blue-50">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-blue-600 text-white font-bold">
                            <tr>
                                <th className="px-8 py-4">Disease Info</th>
                                <th className="px-8 py-4">Symptoms</th>
                                <th className="px-8 py-4 text-center">Decision</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-blue-50">
                            {diseases.length > 0 ? (
                                diseases.map(disease => (
                                    <tr key={disease._id} className="hover:bg-blue-50 transition">
                                        <td className="px-8 py-6">
                                            <div className="font-bold text-blue-900 text-lg">{disease.name}</div>
                                            <div className="text-xs text-gray-500 italic">{disease.description}</div>
                                        </td>
                                        <td className="px-8 py-6 text-sm text-gray-600">{disease.symptoms}</td>
                                        <td className="px-8 py-6">
                                            <div className="flex justify-center gap-3">
                                                <button
                                                    onClick={() => handleApprove(disease._id)}
                                                    className="bg-green-500 hover:bg-green-600 text-white text-xs font-bold px-4 py-2 rounded-xl transition shadow-md"
                                                >
                                                    Approve
                                                </button>
                                                <button
                                                    onClick={() => handleReject(disease._id)}
                                                    className="bg-red-50 text-red-500 hover:bg-red-500 hover:text-white text-xs font-bold px-4 py-2 rounded-xl transition"
                                                >
                                                    Reject
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="3" className="px-8 py-20 text-center text-gray-400 italic">
                                        No pending submissions found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default ApproveSubmissions;





