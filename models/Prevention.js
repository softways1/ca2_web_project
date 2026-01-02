import mongoose from 'mongoose';

const preventionSchema = new mongoose.Schema({
    title: { type: String, required: true },
    category: { type: String, enum: ['Hygiene', 'Vaccination', 'Lifestyle', 'Environment'], required: true },
    description: { type: String, required: true },
    iconType: { type: String, default: 'check' }, // Helps in choosing an icon later
    dateAdded: { type: Date, default: Date.now }
});

export default mongoose.model('Prevention', preventionSchema);