import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const { isAdmin, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    return (
        <nav className="w-full bg-white shadow-md p-5 flex justify-between items-center sticky top-0 z-50 border-b border-blue-100">
            <div className="flex-1 flex justify-start items-center space-x-6">
                <Link to="/" className="text-gray-600 hover:text-blue-600 font-semibold transition">Home</Link>
                <Link to="/symptoms" className="text-gray-600 hover:text-blue-600 font-semibold transition">Symptoms</Link>
                <Link to="/resources" className="text-gray-600 hover:text-blue-600 font-semibold transition">Resources</Link>
                <Link to="/prevention" className="text-gray-600 hover:text-blue-600 font-semibold transition">Prevention</Link>
                <Link to="/community" className="text-gray-600 hover:text-blue-600 font-semibold transition">Community</Link>
            </div>

            <div className="flex-1 text-center">
                <Link to="/" className="text-2xl font-black text-blue-700 tracking-tight">
                    HealthAware <span className="text-blue-400">Punjab</span>
                </Link>
            </div>

            <div className="flex-1 flex justify-end items-center space-x-4">
                {isAdmin ? (
                    <button
                        onClick={handleLogout}
                        className="text-xs font-bold text-red-500 hover:text-red-700 border border-red-100 px-3 py-1.5 rounded-lg transition-all hover:bg-red-50"
                    >
                        Logout
                    </button>
                ) : (
                    <Link
                        to="/admin/login"
                        className="text-xs font-bold text-blue-400 hover:text-blue-600 border border-blue-100 px-3 py-1.5 rounded-lg transition-all hover:bg-blue-50"
                    >
                        Admin Login
                    </Link>
                )}
                <Link
                    to="/new-disease"
                    className="bg-blue-600 text-white px-5 py-2 rounded-full font-bold hover:bg-blue-700 transition shadow-lg text-sm"
                >
                    Report Disease
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;

