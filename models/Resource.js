import mongoose from 'mongoose';

const resourceSchema = new mongoose.Schema({
    name: { type: String, required: true },
    type: { type: String, enum: ['Hospital', 'Pharmacy', 'Helpline'], default: 'Hospital' },
    city: String,
    address: String,
    contact: String,
    addedBy: { type: String, default: 'Admin' }
});

export default mongoose.model('Resource', resourceSchema);