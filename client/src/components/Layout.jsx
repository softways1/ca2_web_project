import Navbar from './Navbar';

const Layout = ({ children }) => {
    return (
        <div className="bg-[#f0f9ff] font-sans min-h-screen w-full">
            <Navbar />
            <div className="w-full max-w-7xl mx-auto px-4 mt-12 pb-20">
                {children}
            </div>
        </div>
    );
};

export default Layout;

