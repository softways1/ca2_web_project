import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminAPI } from '../../services/api';

const ManageAlerts = () => {
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        diseaseName: '',
        location: '',
        severity: 'Medium',
        status: 'Active'
    });

    useEffect(() => {
        loadAlerts();
    }, []);

    const loadAlerts = async () => {
        try {
            const response = await adminAPI.getAlerts();
            setAlerts(response.data);
        } catch (error) {
            console.error('Error loading alerts:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await adminAPI.addAlert(formData);
            setShowForm(false);
            setFormData({ diseaseName: '', location: '', severity: 'Medium', status: 'Active' });
            loadAlerts();
        } catch (error) {
            console.error('Error adding alert:', error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this alert?')) return;
        try {
            await adminAPI.deleteAlert(id);
            loadAlerts();
        } catch (error) {
            console.error('Error deleting:', error);
        }
    };

    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-10">
                <h2 className="text-3xl font-black text-blue-900">Manage Alerts</h2>
                <Link to="/admin/dashboard" className="text-blue-600 font-bold hover:underline">← Back to Dashboard</Link>
            </div>

            <button
                onClick={() => setShowForm(!showForm)}
                className="mb-6 bg-red-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-red-700 transition"
            >
                {showForm ? 'Cancel' : 'Add New Alert'}
            </button>

            {showForm && (
                <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-lg mb-8">
                    <div className="grid md:grid-cols-2 gap-4">
                        <input
                            type="text"
                            placeholder="Disease Name"
                            required
                            value={formData.diseaseName}
                            onChange={(e) => setFormData({ ...formData, diseaseName: e.target.value })}
                            className="px-4 py-2 border border-gray-300 rounded-xl"
                        />
                        <input
                            type="text"
                            placeholder="Location"
                            required
                            value={formData.location}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            className="px-4 py-2 border border-gray-300 rounded-xl"
                        />
                        <select
                            value={formData.severity}
                            onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
                            className="px-4 py-2 border border-gray-300 rounded-xl"
                        >
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                            <option value="Critical">Critical</option>
                        </select>
                        <input
                            type="text"
                            placeholder="Status"
                            value={formData.status}
                            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                            className="px-4 py-2 border border-gray-300 rounded-xl"
                        />
                    </div>
                    <button
                        type="submit"
                        className="mt-4 bg-red-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-red-700 transition"
                    >
                        Add Alert
                    </button>
                </form>
            )}

            {loading ? (
                <div className="text-center py-10">Loading...</div>
            ) : (
                <div className="space-y-4">
                    {alerts.map(alert => (
                        <div key={alert._id} className="bg-red-50 p-6 rounded-2xl border border-red-100 flex justify-between items-start">
                            <div>
                                <h3 className="text-xl font-bold text-red-700">{alert.diseaseName}</h3>
                                <p className="text-sm text-gray-600">📍 {alert.location}</p>
                                <p className="text-sm text-gray-600">Severity: {alert.severity}</p>
                            </div>
                            <button
                                onClick={() => handleDelete(alert._id)}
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

export default ManageAlerts;





