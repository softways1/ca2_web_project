import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { adminAPI } from '../../services/api';

const AddNew = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        symptoms: '',
        nextSteps: ''
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await adminAPI.addDisease(formData);
            alert('Disease added successfully!');
            navigate('/admin/manage-list');
        } catch (error) {
            console.error('Error adding disease:', error);
            alert('Failed to add disease');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-10 rounded-[2.5rem] shadow-xl border border-blue-100">
            <h2 className="text-3xl font-black text-blue-900 mb-6 text-center text-blue-600">Direct Disease Upload</h2>
            
            <form onSubmit={handleSubmit} className="space-y-5">
                <input
                    type="text"
                    name="name"
                    placeholder="Disease Name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full p-4 bg-blue-50 rounded-2xl outline-none border border-transparent focus:border-blue-300"
                />
                
                <textarea
                    name="description"
                    placeholder="Short Description"
                    rows="3"
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full p-4 bg-blue-50 rounded-2xl outline-none border border-transparent focus:border-blue-300"
                />
                
                <input
                    type="text"
                    name="symptoms"
                    placeholder="Symptoms (e.g. High Fever, Cough)"
                    value={formData.symptoms}
                    onChange={(e) => setFormData({ ...formData, symptoms: e.target.value })}
                    className="w-full p-4 bg-blue-50 rounded-2xl outline-none border border-transparent focus:border-blue-300"
                />
                
                <textarea
                    name="nextSteps"
                    placeholder="What to do next / Advice"
                    rows="2"
                    value={formData.nextSteps}
                    onChange={(e) => setFormData({ ...formData, nextSteps: e.target.value })}
                    className="w-full p-4 bg-blue-50 rounded-2xl outline-none border border-transparent focus:border-blue-300"
                />
                
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl hover:bg-blue-700 transition disabled:opacity-50"
                >
                    {loading ? 'Publishing...' : 'Publish Immediately'}
                </button>
            </form>
            <p className="text-center mt-6">
                <Link to="/admin/dashboard" className="text-blue-400 hover:underline">← Back to Dashboard</Link>
            </p>
        </div>
    );
};

export default AddNew;





