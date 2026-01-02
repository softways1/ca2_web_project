import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminAPI } from '../../services/api';

const AdminResources = () => {
    const [resources, setResources] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        type: 'Hospital',
        city: '',
        address: '',
        contact: ''
    });

    useEffect(() => {
        loadResources();
    }, []);

    const loadResources = async () => {
        try {
            const response = await adminAPI.getResources();
            setResources(response.data);
        } catch (error) {
            console.error('Error loading resources:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await adminAPI.addResource(formData);
            setShowForm(false);
            setFormData({ name: '', type: 'Hospital', city: '', address: '', contact: '' });
            loadResources();
        } catch (error) {
            console.error('Error adding resource:', error);
            alert('Failed to add resource');
        }
    };

    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-10">
                <h2 className="text-3xl font-black text-blue-900">Manage Resources</h2>
                <Link to="/admin/dashboard" className="text-blue-600 font-bold hover:underline">← Back to Dashboard</Link>
            </div>

            <button
                onClick={() => setShowForm(!showForm)}
                className="mb-6 bg-blue-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-700 transition"
            >
                {showForm ? 'Cancel' : 'Add New Resource'}
            </button>

            {showForm && (
                <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-lg mb-8">
                    <div className="grid md:grid-cols-2 gap-4">
                        <input
                            type="text"
                            placeholder="Name"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="px-4 py-2 border border-gray-300 rounded-xl"
                        />
                        <select
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                            className="px-4 py-2 border border-gray-300 rounded-xl"
                        >
                            <option value="Hospital">Hospital</option>
                            <option value="Pharmacy">Pharmacy</option>
                            <option value="Helpline">Helpline</option>
                        </select>
                        <input
                            type="text"
                            placeholder="City"
                            value={formData.city}
                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                            className="px-4 py-2 border border-gray-300 rounded-xl"
                        />
                        <input
                            type="text"
                            placeholder="Contact"
                            value={formData.contact}
                            onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                            className="px-4 py-2 border border-gray-300 rounded-xl"
                        />
                        <input
                            type="text"
                            placeholder="Address"
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            className="px-4 py-2 border border-gray-300 rounded-xl md:col-span-2"
                        />
                    </div>
                    <button
                        type="submit"
                        className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-700 transition"
                    >
                        Add Resource
                    </button>
                </form>
            )}

            {loading ? (
                <div className="text-center py-10">Loading...</div>
            ) : (
                <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-blue-50">
                    <table className="w-full">
                        <thead className="bg-blue-50 text-blue-900 font-bold">
                            <tr>
                                <th className="px-8 py-4 text-left">Name</th>
                                <th className="px-8 py-4 text-left">Type</th>
                                <th className="px-8 py-4 text-left">City</th>
                                <th className="px-8 py-4 text-left">Contact</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-blue-50">
                            {resources.map(resource => (
                                <tr key={resource._id} className="hover:bg-blue-50">
                                    <td className="px-8 py-4 font-bold text-blue-900">{resource.name}</td>
                                    <td className="px-8 py-4">{resource.type}</td>
                                    <td className="px-8 py-4">{resource.city}</td>
                                    <td className="px-8 py-4">{resource.contact}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default AdminResources;





