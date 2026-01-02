import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { adminAPI } from '../../services/api';

const EditDisease = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        symptoms: '',
        nextSteps: ''
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        loadDisease();
    }, [id]);

    const loadDisease = async () => {
        try {
            const response = await adminAPI.getDiseaseForEdit(id);
            setFormData({
                name: response.data.name || '',
                description: response.data.description || '',
                symptoms: response.data.symptoms || '',
                nextSteps: response.data.nextSteps || ''
            });
        } catch (error) {
            console.error('Error loading disease:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await adminAPI.updateDisease(id, formData);
            alert('Disease updated successfully!');
            navigate('/admin/manage-list');
        } catch (error) {
            console.error('Error updating disease:', error);
            alert('Failed to update disease');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="text-center py-10">Loading...</div>;
    }

    return (
        <div className="max-w-2xl mx-auto bg-white p-10 rounded-[2.5rem] shadow-xl border border-blue-100">
            <h2 className="text-3xl font-black text-blue-900 mb-6 text-center">Edit Disease</h2>
            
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
                    placeholder="Symptoms"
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
                    disabled={saving}
                    className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl hover:bg-blue-700 transition disabled:opacity-50"
                >
                    {saving ? 'Saving...' : 'Save Changes'}
                </button>
            </form>
            <p className="text-center mt-6">
                <Link to="/admin/manage-list" className="text-blue-400 hover:underline">← Back to Manage List</Link>
            </p>
        </div>
    );
};

export default EditDisease;





