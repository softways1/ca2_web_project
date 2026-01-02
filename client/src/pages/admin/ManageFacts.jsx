import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminAPI } from '../../services/api';

const ManageFacts = () => {
    const [facts, setFacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        emoji: '💡'
    });

    useEffect(() => {
        loadFacts();
    }, []);

    const loadFacts = async () => {
        try {
            const response = await adminAPI.getFacts();
            setFacts(response.data);
        } catch (error) {
            console.error('Error loading facts:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await adminAPI.addFact(formData);
            setShowForm(false);
            setFormData({ title: '', content: '', emoji: '💡' });
            loadFacts();
        } catch (error) {
            console.error('Error adding fact:', error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this fact?')) return;
        try {
            await adminAPI.deleteFact(id);
            loadFacts();
        } catch (error) {
            console.error('Error deleting:', error);
        }
    };

    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-10">
                <h2 className="text-3xl font-black text-blue-900">Manage Facts</h2>
                <Link to="/admin/dashboard" className="text-blue-600 font-bold hover:underline">← Back to Dashboard</Link>
            </div>

            <button
                onClick={() => setShowForm(!showForm)}
                className="mb-6 bg-yellow-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-yellow-700 transition"
            >
                {showForm ? 'Cancel' : 'Add New Fact'}
            </button>

            {showForm && (
                <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-lg mb-8">
                    <div className="space-y-4">
                        <input
                            type="text"
                            placeholder="Emoji"
                            value={formData.emoji}
                            onChange={(e) => setFormData({ ...formData, emoji: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl text-2xl"
                        />
                        <input
                            type="text"
                            placeholder="Title"
                            required
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl"
                        />
                        <textarea
                            placeholder="Content"
                            required
                            value={formData.content}
                            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl"
                            rows="3"
                        />
                    </div>
                    <button
                        type="submit"
                        className="mt-4 bg-yellow-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-yellow-700 transition"
                    >
                        Add Fact
                    </button>
                </form>
            )}

            {loading ? (
                <div className="text-center py-10">Loading...</div>
            ) : (
                <div className="grid md:grid-cols-3 gap-6">
                    {facts.map(fact => (
                        <div key={fact._id} className="bg-white p-6 rounded-2xl shadow-lg relative">
                            <button
                                onClick={() => handleDelete(fact._id)}
                                className="absolute top-2 right-2 text-red-400 hover:text-red-600"
                            >
                                ×
                            </button>
                            <div className="text-4xl mb-4">{fact.emoji}</div>
                            <h3 className="font-bold text-blue-900 mb-2">{fact.title}</h3>
                            <p className="text-sm text-gray-600">{fact.content}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ManageFacts;





