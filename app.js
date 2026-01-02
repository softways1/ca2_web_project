const express = require('express');
const mongoose = require('mongoose');
const expressLayouts = require('express-ejs-layouts');
const Disease = require('./models/Disease');
const Resource = require('./models/Resource');
const session = require('express-session');
const Prevention = require('./models/Prevention');
const Fact = require('./models/Fact');
const Alert = require('./models/Alert');
const EmergencyLink = require('./models/EmergencyLink');
const RecoveryStory = require('./models/RecoveryStory');

const app = express();

// --- 1. SETUP & MIDDLEWARE ---
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.use(expressLayouts);
app.set('layout', 'layout'); 
app.use(session({
    secret: 'punjab-secret-key',
    resave: false,
    saveUninitialized: true
}));
app.use((req, res, next) => {
    res.locals.isAdmin = req.session.isAdmin || false;
    next();
});
// --- 2. DATABASE CONNECTION ---
mongoose.connect('mongodb://127.0.0.1:27017/healthDB')
    .then(() => console.log("✅ Database Connected Successfully"))
    .catch(err => console.log("❌ Connection Error: ", err));

// --- 3. PUBLIC ROUTES ---

app.get('/', async (req, res) => {
    try {
        // Fetch everything from the database
        const diseases = await Disease.find({ isPublished: true }).sort({ createdAt: -1 });
        const alerts = await Alert.find().sort({ createdAt: -1 });
        const facts = await Fact.find().sort({ createdAt: -1 });
        const emergencyLinks = await EmergencyLink.find().sort({ order: 1 });

        // Pass all variables to the index.ejs file
        res.render('index', { 
            diseases, 
            alerts, 
            facts, 
            emergencyLinks
        });
    } catch (err) {
        console.error("Home page error:", err);
        // Fallback: send empty arrays if database fetch fails to prevent crash
        res.render('index', { 
            diseases: [], 
            alerts: [], 
            facts: [], 
            emergencyLinks: [] 
        });
    }
});

app.get('/symptoms', (req, res) => {
    res.render('symptoms', { title: "Symptom Checker", results: undefined });
});

app.post('/symptoms/check', async (req, res) => {
    const query = req.body.userSymptoms;
    const results = await Disease.find({
        symptoms: { $regex: query, $options: 'i' },
        isPublished: true 
    });
    res.render('symptoms', { results });
});

app.get('/resources', async (req, res) => {
    const cityQuery = req.query.city;
    let filter = {};
    if (cityQuery) filter = { city: new RegExp(cityQuery, 'i') };
    const hospitals = await Resource.find(filter);
    res.render('resources', { hospitals });
});

app.get('/new-disease', (req, res) => res.render('new-disease'));

// Ensure this route exists in your app.js to show your existing detail page
// app.get('/disease/:id', async (req, res) => {
//     const disease = await Disease.findById(req.params.id);
//     res.render('disease-detail', { disease }); // Make sure 'disease-detail' matches your filename
// });

app.get('/disease/:id', async (req, res) => {
    try {
        const disease = await Disease.findById(req.params.id);
        
        if (!disease) {
            return res.status(404).send('Disease not found');
        }

        // This matches the filename disease-detail.ejs
        res.render('disease-detail', { 
            disease: disease,
            title: disease.name 
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});
app.post('/report-disease', async (req, res) => {
    const newEntry = new Disease({
        ...req.body,
        isPublished: false 
    });
    await newEntry.save();
    res.send("<script>alert('Submitted! Waiting for Admin approval.'); window.location='/';</script>");
});

// --- 4. ADMIN ROUTES ---

// Admin Login
app.get('/admin/login', (req, res) => res.render('login'));

app.post('/admin/login', (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === 'aman123') {
        req.session.isAdmin = true; // Log the session in
        res.redirect('/admin/dashboard');
    } else {
        res.send("<script>alert('Invalid Credentials'); window.location='/admin/login';</script>");
    }
});

app.get('/admin/logout', (req, res) => {
    req.session.destroy(() => {
        res.redirect('/');
    });
});

// MAIN DASHBOARD (The page with the 4 buttons)
app.get('/admin/dashboard', (req, res) => {
    if (!req.session.isAdmin) {
        return res.redirect('/admin/login'); // Redirect to login if not authenticated
    }
    res.render('admin-dashboard');
});

app.get('/admin/approve-submissions', async (req, res) => {
    const pending = await Disease.find({ isPublished: false });
    res.render('admin-approve', { diseases: pending });
});

// REDIRECTION ROUTES FOR ADMIN BUTTONS
app.get('/admin/add-new', (req, res) => {
    res.render('admin-add-new');
});

app.get('/admin/manage-list', async (req, res) => {
    const published = await Disease.find({ isPublished: true });
    res.render('admin-manage-list', { diseases: published });
});

app.get('/admin/resources', async (req, res) => {
    const resources = await Resource.find();
    res.render('admin-resources', { resources });
});

// ADMIN ACTIONS (CRUD)
app.post('/admin/add-disease', async (req, res) => {
    const adminDisease = new Disease({ ...req.body, isPublished: true });
    await adminDisease.save();
    res.redirect('/admin/manage-list');
});

app.post('/admin/publish/:id', async (req, res) => {
    await Disease.findByIdAndUpdate(req.params.id, { isPublished: true });
    res.redirect('/admin/dashboard');
});

app.post('/admin/delete/:id', async (req, res) => {
    await Disease.findByIdAndDelete(req.params.id);
    res.redirect('/admin/dashboard');
});

app.post('/admin/add-resource', async (req, res) => {
    const newRes = new Resource(req.body);
    await newRes.save();
    res.redirect('/admin/resources');
});

app.get('/admin/edit-disease/:id', async (req, res) => {
    const disease = await Disease.findById(req.params.id);
    res.render('admin-edit', { disease: disease });
});

// Route to handle the Update (Save) logic
app.post('/admin/update-disease/:id', async (req, res) => {
    await Disease.findByIdAndUpdate(req.params.id, {
        name: req.body.name,
        description: req.body.description,
        symptoms: req.body.symptoms,
        nextSteps: req.body.nextSteps
    });
    res.redirect('/admin/manage-list');
});

// --- PUBLIC PREVENTION VIEW ---
app.get('/prevention', async (req, res) => {
    // Fixed typo from 'fisnd' to 'find'
    const tips = await Prevention.find().sort({ dateAdded: -1 });
    res.render('prevention', { tips });
});

// --- ADMIN PREVENTION MANAGEMENT ---

// 1. Show Management Page (Contains both the Form and the List)
app.get('/admin/manage-prevention', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    const tips = await Prevention.find().sort({ dateAdded: -1 });
    res.render('admin-manage-prevention', { tips });
});

// 2. Handle Add New Tip (Redirects back to management list)
app.post('/admin/add-prevention', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    const newTip = new Prevention(req.body);
    await newTip.save();
    // Redirect to management page so admin can see the updated list
    res.redirect('/admin/manage-prevention'); 
});

// 3. Show Edit/Modify Page
app.get('/admin/edit-prevention/:id', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    const tip = await Prevention.findById(req.params.id);
    res.render('admin-edit-prevention', { tip });
});

// 4. Handle Update Logic (Save Modifications)
app.post('/admin/update-prevention/:id', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    await Prevention.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/admin/manage-prevention');
});

// 5. Handle Delete Logic
app.post('/admin/delete-prevention/:id', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    await Prevention.findByIdAndDelete(req.params.id);
    res.redirect('/admin/manage-prevention');
});

app.get('/', async (req, res) => {
    const diseases = await Disease.find({ isPublished: true }).sort({ createdAt: -1 });
    const alerts = await Alert.find().sort({ createdAt: -1 });
    const facts = await Fact.find().sort({ createdAt: -1 });
    const emergencyLinks = await EmergencyLink.find().sort({ order: 1 });

    res.render('index', { diseases, alerts, facts, emergencyLinks });
});

// Manage Alerts Page
app.get('/admin/manage-alerts', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    const alerts = await Alert.find().sort({ createdAt: -1 });
    res.render('admin-manage-alerts', { alerts });
});

// Add Alert
app.post('/admin/add-alert', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    const newAlert = new Alert(req.body);
    await newAlert.save();
    res.redirect('/admin/manage-alerts');
});

// Delete Alert
app.post('/admin/delete-alert/:id', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    await Alert.findByIdAndDelete(req.params.id);
    res.redirect('/admin/manage-alerts');
});

app.get('/admin/manage-facts', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    const facts = await Fact.find().sort({ createdAt: -1 });
    res.render('admin-manage-facts', { facts });
});

app.post('/admin/add-fact', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    await new Fact(req.body).save();
    res.redirect('/admin/manage-facts');
});

app.post('/admin/delete-fact/:id', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    await Fact.findByIdAndDelete(req.params.id);
    res.redirect('/admin/manage-facts');
});

// --- HOTLINE ROUTES ---
app.get('/admin/manage-hotlines', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    const emergencyLinks = await EmergencyLink.find();
    res.render('admin-manage-hotlines', { emergencyLinks });
});

app.post('/admin/add-hotline', async (req, res) => {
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
        res.redirect('/admin/manage-hotlines');
    } catch (err) {
        console.error(err);
        res.status(500).send("Error saving hotline");
    }
});

app.post('/admin/delete-hotline/:id', async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    await EmergencyLink.findByIdAndDelete(req.params.id);
    res.redirect('/admin/manage-hotlines');
});

app.get('/community', async (req, res) => {
    try {
        // Fetch stories from newest to oldest
        const stories = await RecoveryStory.find().sort({ createdAt: -1 });
        res.render('community', { stories, title: "Community Recovery" });
    } catch (err) {
        res.status(500).send("Error loading stories");
    }
});

// Route 2: Handle Form Submission
app.post('/community/add', async (req, res) => {
    try {
        const storyData = req.body;
        await RecoveryStory.create(storyData);
        res.redirect('/community'); // Reload the page to show the new story
    } catch (err) {
        console.error(err);
        res.status(500).send("Could not save your story.");
    }
});

// --- 5. START SERVER ---
app.listen(3000, () => console.log("🚀 Server running at http://localhost:3000"));