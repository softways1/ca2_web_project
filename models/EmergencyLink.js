import mongoose from 'mongoose';

const emergencyLinkSchema = new mongoose.Schema({
    label: { 
        type: String, 
        required: true 
    }, // e.g., "Rescue 1122"
    
    phone: { 
        type: String, 
        required: true 
    }, // e.g., "1122" or "042-111-xxx-xxx"
    
    website: { 
        type: String 
    }, // e.g., "https://www.rescue.gov.pk"
    
    address: { 
        type: String 
    }, // e.g., "Main Canal Bank Road, Lahore, Punjab"
    
    order: { 
        type: Number, 
        default: 0 
    } // To control display priority
});

export default mongoose.model('EmergencyLink', emergencyLinkSchema);