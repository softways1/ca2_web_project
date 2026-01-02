import mongoose from 'mongoose';

const diseaseSchema = new mongoose.Schema({
    name: String,
    description: String,
    symptoms: String,
    nextSteps: String,
    isPublished: { type: Boolean, default: false } 
});

export default mongoose.model('Disease', diseaseSchema);