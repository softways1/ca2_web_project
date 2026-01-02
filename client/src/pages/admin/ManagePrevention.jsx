import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminAPI } from '../../services/api';

const ManagePrevention = () => {
    const [tips, setTips] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        category: 'Hygiene',
        description: ''
    });

    useEffect(() => {
        loadTips();
    }, []);

    const loadTips = async () => {
        try {
            const response = await adminAPI.getPrevention();
            setTips(response.data);
        } catch (error) {
            console.error('Error loading tips:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await adminAPI.addPrevention(formData);
            setShowForm(false);
            setFormData({ title: '', category: 'Hygiene', description: '' });
            loadTips();
        } catch (error) {
            console.error('Error adding tip:', error);
            alert('Failed to add tip');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this prevention tip?')) return;
        try {
            await adminAPI.deletePrevention(id);
            loadTips();
        } catch (error) {
            console.error('Error deleting:', error);
        }
    };

    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-10">
                <h2 className="text-3xl font-black text-blue-900">Manage Prevention Tips</h2>
                <Link to="/admin/dashboard" className="text-blue-600 font-bold hover:underline">← Back to Dashboard</Link>
            </div>

            <button
                onClick={() => setShowForm(!showForm)}
                className="mb-6 bg-blue-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-700 transition"
            >
                {showForm ? 'Cancel' : 'Add New Tip'}
            </button>

            {showForm && (
                <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-lg mb-8">
                    <div className="space-y-4">
                        <input
                            type="text"
                            placeholder="Title"
                            required
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl"
                        />
                        <select
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl"
                        >
                            <option value="Hygiene">Hygiene</option>
                            <option value="Vaccination">Vaccination</option>
                            <option value="Lifestyle">Lifestyle</option>
                            <option value="Environment">Environment</option>
                        </select>
                        <textarea
                            placeholder="Description"
                            required
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl"
                            rows="4"
                        />
                    </div>
                    <button
                        type="submit"
                        className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-700 transition"
                    >
                        Add Tip
                    </button>
                </form>
            )}

            {loading ? (
                <div className="text-center py-10">Loading...</div>
            ) : (
                <div className="space-y-4">
                    {tips.map(tip => (
                        <div key={tip._id} className="bg-white p-6 rounded-2xl shadow-lg flex justify-between items-start">
                            <div>
                                <h3 className="text-xl font-bold text-blue-900">{tip.title}</h3>
                                <span className="text-sm text-gray-500">{tip.category}</span>
                                <p className="text-gray-600 mt-2">{tip.description}</p>
                            </div>
                            <button
                                onClick={() => handleDelete(tip._id)}
                                className="text-red-400 font-bold hover:text-red-600"
                            >
                                Delete
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ManagePrevention;





