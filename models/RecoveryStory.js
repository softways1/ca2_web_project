import mongoose from 'mongoose';

const recoveryStorySchema = new mongoose.Schema({
    userName: { type: String, required: true },
    diseaseName: { type: String, required: true },
    symptoms: { type: String, required: true },
    feelings: { type: String, required: true },
    recoveryPath: { type: String, required: true },
    doctorConsulted: { type: String },
    lifestyleAtThatTime: { type: String },
    recoveryDuration: { type: String },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('RecoveryStory', recoveryStorySchema);