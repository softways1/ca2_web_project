import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { publicAPI } from '../services/api';

const Home = () => {
    const [data, setData] = useState({
        diseases: [],
        alerts: [],
        facts: [],
        emergencyLinks: []
    });
    const [expandedBoxes, setExpandedBoxes] = useState({});

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const response = await publicAPI.getHomeData();
            setData(response.data);
        } catch (error) {
            console.error('Error loading home data:', error);
        }
    };

    const toggleBox = (index) => {
        setExpandedBoxes(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    return (
        <div className="max-w-7xl mx-auto space-y-12">
            <div className="grid lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] shadow-xl border-l-8 border-red-500 flex flex-col h-[450px]">
                    <div className="flex items-center gap-3 mb-6 shrink-0">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                        </span>
                        <h2 className="text-xl font-black text-blue-900 uppercase">Live Alerts</h2>
                    </div>
                    
                    <div className="space-y-4 overflow-y-auto pr-2 no-scrollbar flex-grow">
                        {data.alerts && data.alerts.length > 0 ? (
                            data.alerts.map((alert, index) => (
                                <div key={index} className="bg-red-50 p-5 rounded-2xl border border-red-100">
                                    <h4 className="font-black text-red-700 text-lg uppercase">{alert.diseaseName}</h4>
                                    <p className="text-sm text-red-600/80 font-medium">📍 {alert.location}</p>
                                    {alert.description && (
                                        <p className="text-sm text-gray-700 mt-2">{alert.description}</p>
                                    )}
                                </div>
                            ))
                        ) : (
                            <p className="text-gray-500">No alerts at this time</p>
                        )}
                    </div>
                </div>

                <div className="bg-blue-900 p-8 rounded-[2.5rem] shadow-xl text-white flex flex-col h-[450px]">
                    <h2 className="text-xl font-bold mb-6">🚑 Emergency Hotlines</h2>
                    
                    <div className="space-y-3 overflow-y-auto pr-2 no-scrollbar flex-grow">
                        {data.emergencyLinks && data.emergencyLinks.length > 0 ? (
                            data.emergencyLinks.map((link, index) => (
                                <div key={index} className="flex flex-col gap-2">
                                    <div
                                        onClick={() => toggleBox(index)}
                                        className="cursor-pointer flex items-center justify-between p-4 bg-white/10 rounded-2xl border border-white/5 hover:bg-white/20 transition"
                                    >
                                        <span className="font-bold text-sm">{link.label}</span>
                                        <span>📞</span>
                                    </div>
                                    
                                    {expandedBoxes[index] && (
                                        <div className="bg-blue-950/50 p-4 rounded-xl border border-blue-400/20 animate-fadeIn space-y-3">
                                            <div>
                                                <p className="text-[9px] font-black text-blue-400 uppercase">Phone</p>
                                                <a href={`tel:${link.phone}`} className="text-sm font-bold text-white underline">
                                                    {link.phone || 'No Number Found'}
                                                </a>
                                            </div>
                                            <div>
                                                <p className="text-[9px] font-black text-blue-400 uppercase">Website</p>
                                                <p className="text-xs break-all">{link.website || 'No Website Found'}</p>
                                            </div>
                                            <div>
                                                <p className="text-[9px] font-black text-blue-400 uppercase">Address</p>
                                                <p className="text-xs italic text-blue-100">{link.address || 'No Address Found'}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))
                        ) : (
                            <p className="text-gray-400">No emergency links available</p>
                        )}
                    </div>
                </div>
            </div>

            <section>
                <h2 className="text-3xl font-black text-blue-900 mb-8 px-2">Latest Disease Reports</h2>
                <div className="flex overflow-x-auto pb-8 space-x-6 no-scrollbar snap-x">
                    {data.diseases.map(disease => (
                        <div key={disease._id} className="snap-start flex-none w-80 bg-white rounded-[2.5rem] shadow-lg p-7 border border-blue-50">
                            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 font-bold mb-4">
                                {disease.name.charAt(0)}
                            </div>
                            <h3 className="text-xl font-black text-blue-900 mb-2">{disease.name}</h3>
                            <p className="text-sm text-gray-500 line-clamp-3 mb-4">{disease.description}</p>
                            <Link
                                to={`/disease/${disease._id}`}
                                className="block w-full py-3 bg-blue-600 text-white rounded-xl font-bold text-xs uppercase hover:bg-blue-700 transition text-center"
                            >
                                Full Details
                            </Link>
                        </div>
                    ))}
                </div>
            </section>

            <section className="pb-10">
                <div className="bg-blue-600 p-4 rounded-[2rem] text-center mb-8">
                    <h2 className="text-white font-black uppercase tracking-widest">Health Quick Facts</h2>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {data.facts.map(fact => (
                        <div key={fact._id} className="bg-white p-8 rounded-[2rem] shadow-lg text-center border border-blue-50">
                            <div className="text-4xl mb-4">{fact.emoji}</div>
                            <h4 className="font-black text-blue-900 mb-2">{fact.title}</h4>
                            <p className="text-sm text-gray-500">{fact.content}</p>
                        </div>
                    ))}
                </div>
            </section>

            <style>{`
                .no-scrollbar::-webkit-scrollbar { display: none; }
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                .animate-fadeIn { animation: fadeIn 0.3s ease; }
            `}</style>
        </div>
    );
};

export default Home;





