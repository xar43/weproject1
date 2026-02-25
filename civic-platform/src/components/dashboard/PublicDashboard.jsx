import React, { useState } from 'react';
import {
    ShieldAlert,
    Map as MapIcon,
    HardHat,
    Wind,
    TrendingUp,
    Users,
    ChevronRight,
    AlertTriangle,
    Zap,
    Leaf,
    Info,
    ArrowUpRight,
    Search,
    Menu,
    Bell
} from 'lucide-react';
import { motion } from 'framer-motion';

const DataCard = ({ icon: Icon, title, value, unit, trend, status, color }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-white/20 dark:border-gray-800/50 p-5 rounded-3xl shadow-xl"
    >
        <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-2xl bg-${color}-50 dark:bg-${color}-900/20 text-${color}-600 dark:text-${color}-400`}>
                <Icon size={24} />
            </div>
            {trend && (
                <span className={`flex items-center text-xs font-bold ${trend.startsWith('+') ? 'text-red-500' : 'text-green-500'}`}>
                    <TrendingUp size={14} className="mr-1" />
                    {trend}
                </span>
            )}
        </div>
        <div>
            <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">{title}</h3>
            <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-gray-900 dark:text-white">{value}</span>
                <span className="text-xs font-semibold text-gray-400">{unit}</span>
            </div>
        </div>
        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">{status}</span>
            <ArrowUpRight size={14} className="text-gray-300" />
        </div>
    </motion.div>
);

const PublicDashboard = ({ onJoin }) => {
    const [activeTab, setActiveTab] = useState('overview');

    return (
        <div className="relative min-h-screen bg-gray-50 dark:bg-gray-950 font-sans overflow-hidden">
            {/* Background Map Overlay (Transparent Mock) */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none grayscale contrast-125">
                <img
                    src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=2000"
                    alt="Map Background"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-transparent dark:from-gray-950"></div>
            </div>

            {/* Navigation Header */}
            <nav className="relative z-50 flex items-center justify-between px-6 py-4 backdrop-blur-md bg-white/50 dark:bg-gray-900/50 border-b border-white/20 dark:border-gray-800/50">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                        <ShieldAlert className="text-white" size={20} />
                    </div>
                    <span className="text-xl font-bold text-gray-900 dark:text-white mt-0.5">CivicConnect</span>
                </div>
                <div className="hidden md:flex items-center gap-8">
                    {['Overview', 'Crime', 'Infrastructure', 'Environment', 'Societies'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab.toLowerCase())}
                            className={`text-sm font-semibold transition-colors ${activeTab === tab.toLowerCase() ? 'text-blue-600' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
                <div className="flex items-center gap-4">
                    <button onClick={onJoin} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-2xl font-bold text-sm transition-all shadow-lg shadow-blue-500/20 active:scale-95">
                        Join Platform
                    </button>
                    <button className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl">
                        <Menu size={20} />
                    </button>
                </div>
            </nav>

            {/* Main Content */}
            <main className="relative z-10 max-w-7xl mx-auto px-6 py-8">
                {/* Hero Section */}
                <div className="mb-12">
                    <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4">
                                <Bell size={12} className="animate-pulse" /> Live Transparency Feed
                            </div>
                            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4 leading-tight">
                                Real-time Civic <br />Insights & Ratings
                            </h1>
                            <p className="text-gray-500 dark:text-gray-400 max-w-xl text-lg">
                                Explore government performance, safety metrics, and environmental data for your locality. Verified and updated hourly.
                            </p>
                        </div>

                        <div className="flex items-center gap-2">
                            <div className="relative">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    type="text"
                                    placeholder="Search city or ward..."
                                    className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 py-3 pl-12 pr-6 rounded-2xl shadow-sm outline-none focus:border-blue-500 transition-all w-full md:w-64"
                                />
                            </div>
                            <button
                                onClick={() => window.location.href = '/issue/ISSUE-8X421'}
                                className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 py-3 px-6 rounded-2xl shadow-sm hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all font-bold text-sm flex items-center gap-2 whitespace-nowrap"
                            >
                                <ShieldAlert size={18} className="text-blue-600" />
                                View Sample Issue Ledger
                            </button>
                        </div>
                    </header>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    <DataCard
                        icon={ShieldAlert}
                        title="Avg. Local Crime Rate"
                        value="12.4"
                        unit="/ 10k pop"
                        trend="+2.1%"
                        status="City vs State: +5%"
                        color="red"
                    />
                    <DataCard
                        icon={HardHat}
                        title="Road Infrastructure"
                        value="68"
                        unit="/ 100 pts"
                        trend="-5.4%"
                        status="Pothole Index: High"
                        color="orange"
                    />
                    <DataCard
                        icon={Wind}
                        title="Pollution (AQI)"
                        value="142"
                        unit="Moderate"
                        trend="-12%"
                        status="PM 2.5: Unhealthy"
                        color="yellow"
                    />
                    <DataCard
                        icon={Zap}
                        title="Gov. Innovation Rating"
                        value="8.4"
                        unit="/ 10.0"
                        trend="+0.8"
                        status="National Rank: 14th"
                        color="blue"
                    />
                </div>

                {/* Dynamic Visualization Sections */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                    {/* Infrastructure Rating */}
                    <section className="lg:col-span-2 bg-white/40 dark:bg-gray-900/40 backdrop-blur-xl border border-white/20 dark:border-gray-800/50 rounded-[40px] p-8">
                        <div className="flex justify-between items-center mb-8">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-blue-600 rounded-2xl text-white">
                                    <HardHat size={24} />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">Infrastructure Health</h2>
                                    <p className="text-sm text-gray-500">Breakdown of local development projects</p>
                                </div>
                            </div>
                            <button className="text-blue-600 font-bold text-sm flex items-center gap-1 hover:underline">
                                Full Report <ChevronRight size={16} />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { label: 'Road Quality', value: 45, color: 'bg-red-500' },
                                { label: 'Pothole Density', value: 82, color: 'bg-orange-500' },
                                { label: 'New Innovation', value: 65, color: 'bg-green-500' }
                            ].map((item) => (
                                <div key={item.label} className="bg-white/60 dark:bg-gray-800/60 p-5 rounded-3xl border border-white/20 dark:border-gray-700/30">
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{item.label}</span>
                                    <div className="flex items-baseline gap-2 mt-2 mb-4">
                                        <span className="text-3xl font-black text-gray-900 dark:text-white">{item.value}%</span>
                                    </div>
                                    <div className="h-2 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${item.value}%` }}
                                            className={`h-full ${item.color}`}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Environmental Rating */}
                    <section className="bg-gradient-to-br from-green-500 to-emerald-700 rounded-[40px] p-8 text-white shadow-xl shadow-green-500/20">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl">
                                <Leaf size={24} />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold">Enviro-Score</h2>
                                <p className="text-emerald-100 text-sm">Ward 12 Sustainability</p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="text-center py-6">
                                <span className="text-5xl font-black">A-</span>
                                <p className="text-emerald-100 text-sm mt-1">Excellent Greenery Index</p>
                            </div>

                            <div className="space-y-4">
                                {[
                                    { label: 'Tree Coverage', value: '74%', icon: MapIcon },
                                    { label: 'Water Quality', value: 'Normal', icon: Zap },
                                    { label: 'Air Purity', value: 'Moderate', icon: Wind }
                                ].map((stat) => (
                                    <div key={stat.label} className="flex items-center justify-between bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/10">
                                        <div className="flex items-center gap-3">
                                            <stat.icon size={18} className="text-emerald-200" />
                                            <span className="text-sm font-medium">{stat.label}</span>
                                        </div>
                                        <span className="font-bold">{stat.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                </div>

                {/* Societies/Community Section */}
                <section className="bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl border border-white/20 dark:border-gray-800/50 rounded-[40px] p-8 mb-12">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-indigo-600 rounded-2xl text-white">
                                <Users size={24} />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Active Societies</h2>
                                <p className="text-sm text-gray-500">Verified communities participating in civic engagement</p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <button className="px-4 py-2 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-xl text-xs font-bold hover:bg-indigo-100 transition-colors">View Directory</button>
                            <button className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-600/20 transition-all">List Your Society</button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { name: 'Maplewood Greens', issues: 24, resolved: 18, rank: 1 },
                            { name: 'Skyline Heights', issues: 12, resolved: 11, rank: 2 },
                            { name: 'Oasis Residency', issues: 45, resolved: 32, rank: 3 }
                        ].map((soc) => (
                            <div key={soc.name} className="group p-6 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 hover:border-indigo-400 transition-all hover:shadow-2xl shadow-indigo-500/5">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-[10px] font-bold text-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 px-2 py-1 rounded w-fit">RANK #{soc.rank}</span>
                                    <div className="flex -space-x-2">
                                        {[1, 2, 3].map(i => (
                                            <div key={i} className="w-6 h-6 rounded-full border-2 border-white dark:border-gray-800 bg-gray-200 overflow-hidden">
                                                <img src={`https://i.pravatar.cc/100?u=${soc.name}${i}`} alt="user" />
                                            </div>
                                        ))}
                                        <div className="w-6 h-6 rounded-full border-2 border-white dark:border-gray-800 bg-indigo-600 flex items-center justify-center text-[8px] font-bold text-white">+12</div>
                                    </div>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">{soc.name}</h3>
                                <div className="grid grid-cols-2 gap-4 text-center">
                                    <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-2xl">
                                        <span className="block text-xl font-bold text-gray-900 dark:text-white">{soc.issues}</span>
                                        <span className="text-[10px] text-gray-400 font-bold uppercase">Reported</span>
                                    </div>
                                    <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl">
                                        <span className="block text-xl font-bold text-indigo-600 dark:text-indigo-400">{soc.resolved}</span>
                                        <span className="text-[10px] text-indigo-400 font-bold uppercase">Resolved</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Footer Info Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-12 border-t border-gray-200 dark:border-gray-800">
                    <div className="flex gap-6">
                        <div className="w-14 h-14 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center shrink-0">
                            <Info className="text-gray-400" size={28} />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Know Your Rights</h3>
                            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                                As a citizen, you have the right to transparent governance and timely resolution of public issues under the Citizen Charter.
                            </p>
                            <button className="text-blue-600 font-bold text-xs mt-3 flex items-center gap-1 hover:underline">Read Rights Manual <ChevronRight size={14} /></button>
                        </div>
                    </div>
                    <div className="flex gap-6">
                        <div className="w-14 h-14 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center shrink-0">
                            <AlertTriangle className="text-gray-400" size={28} />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">How to Report</h3>
                            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                                Capture a photo of the civic issue, tag your location, and describe the problem. Our officers will respond within 24-48 hours.
                            </p>
                            <button className="text-blue-600 font-bold text-xs mt-3 flex items-center gap-1 hover:underline">Reporting Guide <ChevronRight size={14} /></button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default PublicDashboard;
