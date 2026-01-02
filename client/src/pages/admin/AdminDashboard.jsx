import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    const adminCards = [
        {
            title: 'User Submissions',
            description: 'Approve or reject public data.',
            link: '/admin/approve-submissions',
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            color: 'orange'
        },
        {
            title: 'Direct Upload',
            description: 'Publish verified disease info.',
            link: '/admin/add-new',
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                </svg>
            ),
            color: 'blue'
        },
        {
            title: 'Manage List',
            description: 'Edit or delete health entries.',
            link: '/admin/manage-list',
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
            ),
            color: 'red'
        },
        {
            title: 'Add Resource',
            description: 'Manage hospitals & helplines.',
            link: '/admin/resources',
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" />
                </svg>
            ),
            color: 'green'
        },
        {
            title: 'Prevention',
            description: 'Manage health advice & tips.',
            link: '/admin/manage-prevention',
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            ),
            color: 'purple'
        },
        {
            title: 'Live Alerts',
            description: 'Currently spreading alerts.',
            link: '/admin/manage-alerts',
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
            ),
            color: 'red'
        },
        {
            title: 'Quick Facts',
            description: 'Manage homepage fact cards.',
            link: '/admin/manage-facts',
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            color: 'yellow'
        },
        {
            title: 'Hotlines',
            description: 'Manage emergency links.',
            link: '/admin/manage-hotlines',
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
            ),
            color: 'blue'
        }
    ];

    const getColorClasses = (color) => {
        const colors = {
            orange: 'bg-orange-100 text-orange-600 group-hover:bg-orange-600 group-hover:text-white border-orange-50 hover:border-orange-400',
            blue: 'bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white border-blue-50 hover:border-blue-400',
            red: 'bg-red-100 text-red-600 group-hover:bg-red-600 group-hover:text-white border-red-50 hover:border-red-400',
            green: 'bg-green-100 text-green-600 group-hover:bg-green-600 group-hover:text-white border-green-50 hover:border-green-400',
            purple: 'bg-purple-100 text-purple-600 group-hover:bg-purple-600 group-hover:text-white border-purple-50 hover:border-purple-400',
            yellow: 'bg-yellow-100 text-yellow-600 group-hover:bg-yellow-600 group-hover:text-white border-yellow-50 hover:border-yellow-400'
        };
        return colors[color] || 'bg-gray-100 text-gray-600';
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-10">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-black text-blue-900 mb-2">Admin Command Center</h1>
                <p className="text-blue-500 font-medium text-lg">Select a task to manage the Punjab Health Portal</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {adminCards.map((card, index) => (
                    <Link
                        key={index}
                        to={card.link}
                        className={`group bg-white p-6 rounded-[2.5rem] shadow-lg border transition-all duration-300 flex flex-col items-center text-center ${getColorClasses(card.color)}`}
                    >
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-colors ${getColorClasses(card.color)}`}>
                            {card.icon}
                        </div>
                        <h3 className="text-lg font-bold text-blue-900">{card.title}</h3>
                        <p className="text-xs text-gray-500 mt-2">{card.description}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default AdminDashboard;





