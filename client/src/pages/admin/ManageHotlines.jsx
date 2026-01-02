import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminAPI } from '../../services/api';

const ManageHotlines = () => {
    const [hotlines, setHotlines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        label: '',
        phone: '',
        website: '',
        address: '',
        order: 0
    });

    useEffect(() => {
        loadHotlines();
    }, []);

    const loadHotlines = async () => {
        try {
            const response = await adminAPI.getHotlines();
            setHotlines(response.data);
        } catch (error) {
            console.error('Error loading hotlines:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await adminAPI.addHotline(formData);
            setShowForm(false);
            setFormData({ label: '', phone: '', website: '', address: '', order: 0 });
            loadHotlines();
        } catch (error) {
            console.error('Error adding hotline:', error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this hotline?')) return;
        try {
            await adminAPI.deleteHotline(id);
            loadHotlines();
        } catch (error) {
            console.error('Error deleting:', error);
        }
    };

    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-10">
                <h2 className="text-3xl font-black text-blue-900">Manage Hotlines</h2>
                <Link to="/admin/dashboard" className="text-blue-600 font-bold hover:underline">← Back to Dashboard</Link>
            </div>

            <button
                onClick={() => setShowForm(!showForm)}
                className="mb-6 bg-blue-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-700 transition"
            >
                {showForm ? 'Cancel' : 'Add New Hotline'}
            </button>

            {showForm && (
                <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-lg mb-8">
                    <div className="space-y-4">
                        <input
                            type="text"
                            placeholder="Label (e.g., Rescue 1122)"
                            required
                            value={formData.label}
                            onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl"
                        />
                        <input
                            type="text"
                            placeholder="Phone"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl"
                        />
                        <input
                            type="text"
                            placeholder="Website"
                            value={formData.website}
                            onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl"
                        />
                        <input
                            type="text"
                            placeholder="Address"
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl"
                        />
                        <input
                            type="number"
                            placeholder="Order"
                            value={formData.order}
                            onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl"
                        />
                    </div>
                    <button
                        type="submit"
                        className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-700 transition"
                    >
                        Add Hotline
                    </button>
                </form>
            )}

            {loading ? (
                <div className="text-center py-10">Loading...</div>
            ) : (
                <div className="space-y-4">
                    {hotlines.map(hotline => (
                        <div key={hotline._id} className="bg-white p-6 rounded-2xl shadow-lg flex justify-between items-start">
                            <div>
                                <h3 className="text-xl font-bold text-blue-900">{hotline.label}</h3>
                                <p className="text-sm text-gray-600">📞 {hotline.phone}</p>
                                {hotline.website && <p className="text-sm text-gray-600">🌐 {hotline.website}</p>}
                                {hotline.address && <p className="text-sm text-gray-600">📍 {hotline.address}</p>}
                            </div>
                            <button
                                onClick={() => handleDelete(hotline._id)}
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

export default ManageHotlines;





