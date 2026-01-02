import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Public Pages
import Home from './pages/Home';
import Symptoms from './pages/Symptoms';
import Resources from './pages/Resources';
import Prevention from './pages/Prevention';
import Community from './pages/Community';
import DiseaseDetail from './pages/DiseaseDetail';
import NewDisease from './pages/NewDisease';

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import ApproveSubmissions from './pages/admin/ApproveSubmissions';
import AddNew from './pages/admin/AddNew';
import ManageList from './pages/admin/ManageList';
import EditDisease from './pages/admin/EditDisease';
import AdminResources from './pages/admin/AdminResources';
import ManagePrevention from './pages/admin/ManagePrevention';
import ManageAlerts from './pages/admin/ManageAlerts';
import ManageFacts from './pages/admin/ManageFacts';
import ManageHotlines from './pages/admin/ManageHotlines';

function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<Layout><Home /></Layout>} />
                    <Route path="/symptoms" element={<Layout><Symptoms /></Layout>} />
                    <Route path="/resources" element={<Layout><Resources /></Layout>} />
                    <Route path="/prevention" element={<Layout><Prevention /></Layout>} />
                    <Route path="/community" element={<Layout><Community /></Layout>} />
                    <Route path="/disease/:id" element={<Layout><DiseaseDetail /></Layout>} />
                    <Route path="/new-disease" element={<Layout><NewDisease /></Layout>} />

                    {/* Admin Routes */}
                    <Route path="/admin/login" element={<AdminLogin />} />
                    <Route
                        path="/admin/dashboard"
                        element={
                            <ProtectedRoute>
                                <Layout><AdminDashboard /></Layout>
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/approve-submissions"
                        element={
                            <ProtectedRoute>
                                <Layout><ApproveSubmissions /></Layout>
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/add-new"
                        element={
                            <ProtectedRoute>
                                <Layout><AddNew /></Layout>
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/manage-list"
                        element={
                            <ProtectedRoute>
                                <Layout><ManageList /></Layout>
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/edit-disease/:id"
                        element={
                            <ProtectedRoute>
                                <Layout><EditDisease /></Layout>
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/resources"
                        element={
                            <ProtectedRoute>
                                <Layout><AdminResources /></Layout>
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/manage-prevention"
                        element={
                            <ProtectedRoute>
                                <Layout><ManagePrevention /></Layout>
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/manage-alerts"
                        element={
                            <ProtectedRoute>
                                <Layout><ManageAlerts /></Layout>
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/manage-facts"
                        element={
                            <ProtectedRoute>
                                <Layout><ManageFacts /></Layout>
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/manage-hotlines"
                        element={
                            <ProtectedRoute>
                                <Layout><ManageHotlines /></Layout>
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </Router>
        </AuthProvider>
    );
}

export default App;
