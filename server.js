import express from 'express';
import mongoose from 'mongoose';
import session from 'express-session';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import Disease from './models/Disease.js';
import Resource from './models/Resource.js';
import Prevention from './models/Prevention.js';
import Fact from './models/Fact.js';
import Alert from './models/Alert.js';
import EmergencyLink from './models/EmergencyLink.js';
import RecoveryStory from './models/RecoveryStory.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// --- MIDDLEWARE ---
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
    secret: 'punjab-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false,
        httpOnly: true,
        // Session cookie - expires when browser closes
        maxAge: null
    }
}));

// Serve static files from React app in production
if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, 'client/dist')));
}

// --- DATABASE CONNECTION ---
mongoose.connect('mongodb://127.0.0.1:27017/healthDB')
    .then(() => console.log("✅ Database Connected Successfully"))
    .catch(err => console.log("❌ Connection Error: ", err));

// --- API ROUTES ---

// Check admin status
app.get('/api/auth/status', (req, res) => {
    res.json({ isAdmin: req.session.isAdmin || false });
});

// Admin Login
app.post('/api/admin/login', (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === 'aman123') {
        req.session.isAdmin = true;
        res.json({ success: true, message: 'Login successful' });
    } else {
        res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
});

// Admin Logout
app.post('/api/admin/logout', (req, res) => {
    req.session.destroy(() => {
        res.json({ success: true, message: 'Logged out successfully' });
    });
});

// Admin Logout (GET endpoint for sendBeacon)
app.get('/api/admin/logout', (req, res) => {
    req.session.destroy(() => {
        res.json({ success: true, message: 'Logged out successfully' });
    });
});

// Middleware to check admin authentication
const requireAdmin = (req, res, next) => {
    if (!req.session.isAdmin) {
        return res.status(401).json({ success: false, message: 'Unauthorized' });
    }
    next();
};

// --- PUBLIC API ROUTES ---

// Homepage data
app.get('/api/home', async (req, res) => {
    try {
        const diseases = await Disease.find({ isPublished: true }).sort({ createdAt: -1 });
        const alerts = await Alert.find().sort({ createdAt: -1 });
        const facts = await Fact.find().sort({ createdAt: -1 });
        const emergencyLinks = await EmergencyLink.find().sort({ order: 1 });
        res.json({ diseases, alerts, facts, emergencyLinks });
    } catch (err) {
        console.error("Home page error:", err);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get single disease
app.get('/api/disease/:id', async (req, res) => {
    try {
        const disease = await Disease.findById(req.params.id);
        if (!disease) {
            return res.status(404).json({ error: 'Disease not found' });
        }
        res.json(disease);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// Search symptoms
app.post('/api/symptoms/check', async (req, res) => {
    try {
        const { userSymptoms } = req.body;
        const results = await Disease.find({
            symptoms: { $regex: userSymptoms, $options: 'i' },
            isPublished: true
        });
        res.json(results);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Get resources
app.get('/api/resources', async (req, res) => {
    try {
        const cityQuery = req.query.city;
        let filter = {};
        if (cityQuery) filter = { city: new RegExp(cityQuery, 'i') };
        const hospitals = await Resource.find(filter);
        res.json(hospitals);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Report disease
app.post('/api/report-disease', async (req, res) => {
    try {
        const newEntry = new Disease({
            ...req.body,
            isPublished: false
        });
        await newEntry.save();
        res.json({ success: true, message: 'Submitted! Waiting for Admin approval.' });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Get prevention tips
app.get('/api/prevention', async (req, res) => {
    try {
        const tips = await Prevention.find().sort({ dateAdded: -1 });
        res.json(tips);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Get community stories
app.get('/api/community', async (req, res) => {
    try {
        const stories = await RecoveryStory.find().sort({ createdAt: -1 });
        res.json(stories);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Add community story
app.post('/api/community/add', async (req, res) => {
    try {
        const storyData = req.body;
        await RecoveryStory.create(storyData);
        res.json({ success: true, message: 'Story added successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Could not save your story.' });
    }
});

// --- ADMIN API ROUTES ---

// Get pending submissions
app.get('/api/admin/approve-submissions', requireAdmin, async (req, res) => {
    try {
        const pending = await Disease.find({ isPublished: false });
        res.json(pending);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Get published diseases
app.get('/api/admin/manage-list', requireAdmin, async (req, res) => {
    try {
        const published = await Disease.find({ isPublished: true });
        res.json(published);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Add disease (admin)
app.post('/api/admin/add-disease', requireAdmin, async (req, res) => {
    try {
        const adminDisease = new Disease({ ...req.body, isPublished: true });
        await adminDisease.save();
        res.json({ success: true, message: 'Disease added successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Publish disease
app.post('/api/admin/publish/:id', requireAdmin, async (req, res) => {
    try {
        await Disease.findByIdAndUpdate(req.params.id, { isPublished: true });
        res.json({ success: true, message: 'Disease published successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Delete disease
app.delete('/api/admin/delete/:id', requireAdmin, async (req, res) => {
    try {
        await Disease.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Disease deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Get disease for editing
app.get('/api/admin/edit-disease/:id', requireAdmin, async (req, res) => {
    try {
        const disease = await Disease.findById(req.params.id);
        res.json(disease);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Update disease
app.put('/api/admin/update-disease/:id', requireAdmin, async (req, res) => {
    try {
        await Disease.findByIdAndUpdate(req.params.id, {
            name: req.body.name,
            description: req.body.description,
            symptoms: req.body.symptoms,
            nextSteps: req.body.nextSteps
        });
        res.json({ success: true, message: 'Disease updated successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Get resources (admin)
app.get('/api/admin/resources', requireAdmin, async (req, res) => {
    try {
        const resources = await Resource.find();
        res.json(resources);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Add resource
app.post('/api/admin/add-resource', requireAdmin, async (req, res) => {
    try {
        const newRes = new Resource(req.body);
        await newRes.save();
        res.json({ success: true, message: 'Resource added successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Get prevention tips (admin)
app.get('/api/admin/manage-prevention', requireAdmin, async (req, res) => {
    try {
        const tips = await Prevention.find().sort({ dateAdded: -1 });
        res.json(tips);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Add prevention tip
app.post('/api/admin/add-prevention', requireAdmin, async (req, res) => {
    try {
        const newTip = new Prevention(req.body);
        await newTip.save();
        res.json({ success: true, message: 'Prevention tip added successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Get prevention tip for editing
app.get('/api/admin/edit-prevention/:id', requireAdmin, async (req, res) => {
    try {
        const tip = await Prevention.findById(req.params.id);
        res.json(tip);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Update prevention tip
app.put('/api/admin/update-prevention/:id', requireAdmin, async (req, res) => {
    try {
        await Prevention.findByIdAndUpdate(req.params.id, req.body);
        res.json({ success: true, message: 'Prevention tip updated successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Delete prevention tip
app.delete('/api/admin/delete-prevention/:id', requireAdmin, async (req, res) => {
    try {
        await Prevention.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Prevention tip deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Get alerts (admin)
app.get('/api/admin/manage-alerts', requireAdmin, async (req, res) => {
    try {
        const alerts = await Alert.find().sort({ createdAt: -1 });
        res.json(alerts);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Add alert
app.post('/api/admin/add-alert', requireAdmin, async (req, res) => {
    try {
        const newAlert = new Alert(req.body);
        await newAlert.save();
        res.json({ success: true, message: 'Alert added successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Delete alert
app.delete('/api/admin/delete-alert/:id', requireAdmin, async (req, res) => {
    try {
        await Alert.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Alert deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Get facts (admin)
app.get('/api/admin/manage-facts', requireAdmin, async (req, res) => {
    try {
        const facts = await Fact.find().sort({ createdAt: -1 });
        res.json(facts);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Add fact
app.post('/api/admin/add-fact', requireAdmin, async (req, res) => {
    try {
        await new Fact(req.body).save();
        res.json({ success: true, message: 'Fact added successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Delete fact
app.delete('/api/admin/delete-fact/:id', requireAdmin, async (req, res) => {
    try {
        await Fact.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Fact deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Get hotlines (admin)
app.get('/api/admin/manage-hotlines', requireAdmin, async (req, res) => {
    try {
        const emergencyLinks = await EmergencyLink.find();
        res.json(emergencyLinks);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Add hotline
app.post('/api/admin/add-hotline', requireAdmin, async (req, res) => {
    try {
        const { label, phone, website, address, order } = req.body;
        const newLink = new EmergencyLink({
            label,
            phone,
            website,
            address,
            order: order || 0
        });
        await newLink.save();
        res.json({ success: true, message: 'Hotline added successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error saving hotline' });
    }
});

// Delete hotline
app.delete('/api/admin/delete-hotline/:id', requireAdmin, async (req, res) => {
    try {
        await EmergencyLink.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Hotline deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Serve React app in production
if (process.env.NODE_ENV === 'production') {
    app.get('*', (req, res) => {
        res.sendFile(path.join(__dirname, 'client/dist/index.html'));
    });
}

// --- START SERVER ---
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});




