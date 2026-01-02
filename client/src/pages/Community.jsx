import { useEffect, useState } from 'react';
import { publicAPI } from '../services/api';

const Community = () => {
    const [stories, setStories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        userName: '',
        diseaseName: '',
        symptoms: '',
        feelings: '',
        recoveryPath: '',
        doctorConsulted: '',
        lifestyleAtThatTime: '',
        recoveryDuration: ''
    });

    useEffect(() => {
        loadStories();
    }, []);

    const loadStories = async () => {
        try {
            const response = await publicAPI.getCommunity();
            setStories(response.data);
        } catch (error) {
            console.error('Error loading stories:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await publicAPI.addStory(formData);
            setShowForm(false);
            setFormData({
                userName: '',
                diseaseName: '',
                symptoms: '',
                feelings: '',
                recoveryPath: '',
                doctorConsulted: '',
                lifestyleAtThatTime: '',
                recoveryDuration: ''
            });
            loadStories();
            alert('Your story has been added successfully!');
        } catch (error) {
            console.error('Error adding story:', error);
            alert('Failed to add story. Please try again.');
        }
    };

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black text-blue-900">Community Recovery Stories</h1>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold hover:bg-blue-700 transition"
                >
                    {showForm ? 'Cancel' : 'Share Your Story'}
                </button>
            </div>

            {showForm && (
                <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg mb-8">
                    <h2 className="text-2xl font-bold text-blue-900 mb-6">Share Your Recovery Story</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Your Name</label>
                            <input
                                type="text"
                                required
                                value={formData.userName}
                                onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-xl"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Disease Name</label>
                            <input
                                type="text"
                                required
                                value={formData.diseaseName}
                                onChange={(e) => setFormData({ ...formData, diseaseName: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-xl"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Symptoms</label>
                            <textarea
                                required
                                value={formData.symptoms}
                                onChange={(e) => setFormData({ ...formData, symptoms: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-xl"
                                rows="3"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Feelings</label>
                            <textarea
                                required
                                value={formData.feelings}
                                onChange={(e) => setFormData({ ...formData, feelings: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-xl"
                                rows="3"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Recovery Path</label>
                            <textarea
                                required
                                value={formData.recoveryPath}
                                onChange={(e) => setFormData({ ...formData, recoveryPath: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-xl"
                                rows="3"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Doctor Consulted</label>
                            <input
                                type="text"
                                value={formData.doctorConsulted}
                                onChange={(e) => setFormData({ ...formData, doctorConsulted: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-xl"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Lifestyle at That Time</label>
                            <textarea
                                value={formData.lifestyleAtThatTime}
                                onChange={(e) => setFormData({ ...formData, lifestyleAtThatTime: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-xl"
                                rows="2"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Recovery Duration</label>
                            <input
                                type="text"
                                value={formData.recoveryDuration}
                                onChange={(e) => setFormData({ ...formData, recoveryDuration: e.target.value })}
                                placeholder="e.g., 2 weeks"
                                className="w-full px-4 py-2 border border-gray-300 rounded-xl"
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="mt-6 bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition"
                    >
                        Submit Story
                    </button>
                </form>
            )}

            {loading ? (
                <div className="text-center py-10">Loading...</div>
            ) : (
                <div className="space-y-6">
                    {stories.map(story => (
                        <div key={story._id} className="bg-white p-8 rounded-2xl shadow-lg border border-blue-50">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-2xl font-black text-blue-900">{story.userName}</h3>
                                <span className="text-sm text-gray-500">
                                    {new Date(story.createdAt).toLocaleDateString()}
                                </span>
                            </div>
                            <p className="text-lg font-bold text-blue-700 mb-4">Recovered from: {story.diseaseName}</p>
                            <div className="space-y-3">
                                <div>
                                    <h4 className="font-bold text-gray-700">Symptoms:</h4>
                                    <p className="text-gray-600">{story.symptoms}</p>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-700">Feelings:</h4>
                                    <p className="text-gray-600">{story.feelings}</p>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-700">Recovery Path:</h4>
                                    <p className="text-gray-600">{story.recoveryPath}</p>
                                </div>
                                {story.doctorConsulted && (
                                    <div>
                                        <h4 className="font-bold text-gray-700">Doctor Consulted:</h4>
                                        <p className="text-gray-600">{story.doctorConsulted}</p>
                                    </div>
                                )}
                                {story.recoveryDuration && (
                                    <div>
                                        <h4 className="font-bold text-gray-700">Recovery Duration:</h4>
                                        <p className="text-gray-600">{story.recoveryDuration}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {!loading && stories.length === 0 && (
                <div className="text-center py-10 text-gray-500">
                    No recovery stories yet. Be the first to share!
                </div>
            )}
        </div>
    );
};

export default Community;





