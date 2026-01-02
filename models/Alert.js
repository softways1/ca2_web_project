import mongoose from 'mongoose';

const alertSchema = new mongoose.Schema({
    diseaseName: { type: String, required: true },
    location: { type: String, required: true }, // e.g., "Multan Division"
    severity: { 
        type: String, 
        enum: ['Low', 'Medium', 'High', 'Critical'], 
        default: 'Medium' 
    },
    status: { type: String, default: 'Active' }, // e.g., "Monitoring" or "Outbreak"
    time: { type: String, default: () => new Date().toLocaleTimeString() },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Alert', alertSchema);