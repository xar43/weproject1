import React, { useState } from 'react';
import {
    Search,
    Filter,
    ShieldCheck,
    ArrowLeft,
    TrendingUp,
    CheckCircle,
    AlertTriangle,
    MapPin,
    Clock,
    User,
    ChevronRight,
    Flag,
    X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock Data for Civic Contributors
const contributorsData = [
    {
        id: "C-9021",
        name: "Arnav Varma",
        district: "Ward 12, Greater Noida",
        badge: "District Guardian",
        badgeColor: "bg-indigo-600",
        stats: {
            reported: 145,
            resolved: 132,
            rate: 91,
            escalations: 12,
            impactScore: 9450
        },
        timeline: [
            { date: "Oct 12", event: "Reported severe pothole on Main Auth Rd", status: "Resolved" },
            { date: "Oct 10", event: "Escalated stagnant water issue", status: "In Progress" },
            { date: "Oct 05", event: "Validated 5 community reports", status: "Validated" }
        ],
        avgResponseTime: "4.2 hours",
        communityEndorsements: 342
    },
    {
        id: "C-8834",
        name: "Priya Sharma",
        district: "Sector 15, Noida",
        badge: "Accountability Leader",
        badgeColor: "bg-blue-600",
        stats: {
            reported: 89,
            resolved: 76,
            rate: 85,
            escalations: 8,
            impactScore: 7200
        },
        timeline: [
            { date: "Oct 14", event: "Reported broken streetlights", status: "Resolved" },
            { date: "Oct 08", event: "Reported illegal dumping", status: "Resolved" }
        ],
        avgResponseTime: "6.5 hours",
        communityEndorsements: 215
    },
    {
        id: "C-7122",
        name: "Vikram Singh",
        district: "Indirapuram, GZB",
        badge: "Public Watcher",
        badgeColor: "bg-emerald-600",
        stats: {
            reported: 45,
            resolved: 38,
            rate: 84,
            escalations: 2,
            impactScore: 4100
        },
        timeline: [
            { date: "Oct 11", event: "Reported traffic signal failure", status: "Assigned" }
        ],
        avgResponseTime: "12 hours",
        communityEndorsements: 89
    },
    {
        id: "C-6541",
        name: "Neha Gupta",
        district: "Sector 62, Noida",
        badge: "Area Advocate",
        badgeColor: "bg-amber-600",
        stats: {
            reported: 28,
            resolved: 22,
            rate: 78,
            escalations: 1,
            impactScore: 2800
        },
        timeline: [],
        avgResponseTime: "18 hours",
        communityEndorsements: 45
    },
    {
        id: "C-5520",
        name: "Rohan Khanna",
        district: "Crossing Republik",
        badge: "Civic Reporter",
        badgeColor: "bg-slate-600",
        stats: {
            reported: 12,
            resolved: 9,
            rate: 75,
            escalations: 0,
            impactScore: 1200
        },
        timeline: [],
        avgResponseTime: "24 hours",
        communityEndorsements: 12
    }
];

// Reusable Components
const BadgeIcon = ({ color, size = 20 }) => (
    <div className={`flex items-center justify-center rounded-lg ${color} text-white shadow-md`} style={{ width: size, height: size }}>
        <ShieldCheck size={size * 0.6} />
    </div>
);

const StatBlock = ({ label, value, highlight = false, subtitle }) => (
    <div className="flex flex-col">
        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{label}</span>
        <div className={`text-lg font-black ${highlight ? 'text-blue-600 dark:text-blue-400' : 'text-gray-900 dark:text-white'}`}>
            {value}
            {subtitle && <span className="text-[10px] text-gray-400 ml-1 font-medium">{subtitle}</span>}
        </div>
    </div>
);

const ContributorCard = ({ contributor, onClick }) => (
    <div className="bg-white dark:bg-gray-900 rounded-[2rem] p-6 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between h-full">
        <div>
            {/* Header */}
            <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center border border-gray-200 dark:border-gray-700">
                        <User className="text-gray-400" size={24} />
                    </div>
                    <div>
                        <h3 className="text-lg font-black tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
                            {contributor.name}
                        </h3>
                        <p className="text-xs font-bold text-gray-500 tracking-wider flex items-center gap-1 mt-0.5">
                            <MapPin size={12} className="text-blue-600" /> {contributor.district}
                        </p>
                    </div>
                </div>
                <div className="text-right">
                    <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 flex items-center gap-1 justify-end">
                        Impact Score <TrendingUp size={12} />
                    </span>
                    <div className="text-2xl font-black text-gray-900 dark:text-white leading-none mt-1">
                        {contributor.stats.impactScore.toLocaleString()}
                    </div>
                </div>
            </div>

            {/* Badge Indicator */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700 mb-6">
                <BadgeIcon color={contributor.badgeColor} size={24} />
                <span className="text-xs font-bold uppercase tracking-widest text-gray-700 dark:text-gray-300">
                    {contributor.badge}
                </span>
            </div>

            {/* Core Metrics Grid */}
            <div className="grid grid-cols-2 gap-y-4 gap-x-2 border-t border-gray-100 dark:border-gray-800 pt-5">
                <StatBlock label="Resolved Issues" value={contributor.stats.resolved} />
                <StatBlock label="Success Rate" value={`${contributor.stats.rate}%`} highlight />
                <StatBlock label="Total Reported" value={contributor.stats.reported} />
                <StatBlock label="Escalations" value={contributor.stats.escalations} />
            </div>
        </div>

        <button
            onClick={() => onClick(contributor)}
            className="mt-6 w-full py-3.5 bg-gray-50 hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-900 dark:text-white rounded-xl font-black text-xs uppercase tracking-widest border border-gray-200 dark:border-gray-700 transition flex items-center justify-center gap-2"
        >
            View Civic Profile <ChevronRight size={16} />
        </button>
    </div>
);

const ProfileModal = ({ contributor, onClose }) => {
    if (!contributor) return null;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-white dark:bg-gray-900 w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/10 dark:border-gray-800 max-h-[90vh] flex flex-col"
            >
                {/* Modal Header */}
                <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-start bg-gray-50/50 dark:bg-gray-800/50">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-2xl flex items-center justify-center border-2 border-white dark:border-gray-800">
                            <User className="text-gray-500" size={32} />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h3 className="font-black text-2xl tracking-tight text-gray-900 dark:text-white">{contributor.name}</h3>
                                <span className="px-2 py-0.5 bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-[9px] font-black uppercase tracking-widest rounded">ID: {contributor.id}</span>
                            </div>
                            <p className="text-sm font-bold text-gray-500 dark:text-gray-400 mt-1">{contributor.district}</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition text-gray-500">
                        <X size={24} />
                    </button>
                </div>

                {/* Modal Body (Scrollable) */}
                <div className="p-6 md:p-8 overflow-y-auto custom-scrollbar">

                    {/* Badge & Impact Score Hero */}
                    <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-6 md:p-8 text-white mb-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
                        <div className="flex items-center gap-4">
                            <BadgeIcon color={contributor.badgeColor} size={48} />
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Current Tier</p>
                                <h4 className="text-2xl font-black">{contributor.badge}</h4>
                            </div>
                        </div>
                        <div className="w-full md:w-px h-px md:h-16 bg-white/10 hidden md:block"></div>
                        <div className="text-left md:text-right w-full md:w-auto">
                            <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Civic Impact Score</p>
                            <div className="text-4xl font-black text-blue-400">{contributor.stats.impactScore.toLocaleString()}</div>
                        </div>
                    </div>

                    {/* Detailed Data */}
                    <h4 className="font-black text-lg mb-4 flex items-center gap-2 dark:text-white">
                        <TrendingUp size={20} className="text-blue-600" /> Validation Metrics
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                        <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 text-center">
                            <CheckCircle size={20} className="text-green-500 mx-auto mb-2" />
                            <div className="text-2xl font-black text-gray-900 dark:text-white">{contributor.stats.resolved}</div>
                            <div className="text-[9px] font-bold uppercase tracking-widest text-gray-500 mt-1">Verified Fixes</div>
                        </div>
                        <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 text-center">
                            <ShieldCheck size={20} className="text-blue-500 mx-auto mb-2" />
                            <div className="text-2xl font-black text-gray-900 dark:text-white">{contributor.communityEndorsements}</div>
                            <div className="text-[9px] font-bold uppercase tracking-widest text-gray-500 mt-1">Endorsements</div>
                        </div>
                        <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 text-center">
                            <Clock size={20} className="text-orange-500 mx-auto mb-2" />
                            <div className="text-xl font-black text-gray-900 dark:text-white mt-1">{contributor.avgResponseTime}</div>
                            <div className="text-[9px] font-bold uppercase tracking-widest text-gray-500 mt-2">Avg Auth Response</div>
                        </div>
                        <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 text-center">
                            <AlertTriangle size={20} className="text-red-500 mx-auto mb-2" />
                            <div className="text-2xl font-black text-gray-900 dark:text-white">{contributor.stats.escalations}</div>
                            <div className="text-[9px] font-bold uppercase tracking-widest text-gray-500 mt-1">Successful Esc.</div>
                        </div>
                    </div>

                    {/* Timeline */}
                    <h4 className="font-black text-lg mb-4 flex items-center gap-2 dark:text-white">
                        <Clock size={20} className="text-blue-600" /> Recent Validated Activity
                    </h4>
                    <div className="space-y-4 mb-8">
                        {contributor.timeline.length > 0 ? contributor.timeline.map((item, idx) => (
                            <div key={idx} className="flex gap-4 p-4 border border-gray-100 dark:border-gray-800 rounded-2xl bg-white dark:bg-gray-900/50">
                                <div className="text-xs font-bold text-gray-400 tracking-wider pt-1">{item.date}</div>
                                <div>
                                    <p className="text-sm font-bold text-gray-900 dark:text-gray-200">{item.event}</p>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded mt-1 inline-block">
                                        {item.status}
                                    </span>
                                </div>
                            </div>
                        )) : (
                            <div className="p-4 text-center text-sm font-bold text-gray-400 bg-gray-50 dark:bg-gray-800 rounded-2xl">
                                No recent activity available.
                            </div>
                        )}
                    </div>
                </div>

                {/* Modal Footer (Anti-Abuse) */}
                <div className="p-4 md:px-8 md:py-4 border-t border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 flex justify-end">
                    <button className="text-xs font-bold text-red-500 hover:text-red-700 flex items-center gap-1 uppercase tracking-widest transition">
                        <Flag size={14} /> Report Manipulation
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

// Main Page Component
const SocialContributors = ({ onBack }) => {
    const [search, setSearch] = useState('');
    const [timeFilter, setTimeFilter] = useState('All Time');
    const [selectedContributor, setSelectedContributor] = useState(null);

    // Sorting by Impact Score (The core requirement)
    const sortedContributors = [...contributorsData]
        .filter(c => c.name.toLowerCase().includes(search.toLowerCase()))
        .sort((a, b) => b.stats.impactScore - a.stats.impactScore);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pb-24 font-sans text-gray-900 dark:text-gray-100 transition-colors duration-300">

            {/* Professional Header */}
            <nav className="sticky top-0 z-40 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <button
                        onClick={onBack}
                        className="p-2.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                    >
                        <ArrowLeft size={18} />
                    </button>
                    <div>
                        <h1 className="text-xl md:text-2xl font-black tracking-tight flex items-center gap-2">
                            <ShieldCheck className="text-blue-600" /> Civic Merit System
                        </h1>
                        <p className="text-[10px] md:text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">
                            Citizens driving real civic change through verified reporting.
                        </p>
                    </div>
                </div>

                {/* Search & Main Filter */}
                <div className="flex items-center gap-2 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                        <input
                            type="text"
                            placeholder="Search leaders..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-xl border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-gray-900 outline-none font-bold text-sm transition-all"
                        />
                    </div>
                    <button className="px-4 py-2 bg-gray-900 dark:bg-gray-800 text-white dark:text-gray-300 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-black dark:hover:bg-gray-700 transition">
                        <Filter size={14} /> Filters
                    </button>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-6 py-8">

                {/* Explanation Banner (Anti-influencer phrasing) */}
                <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-2xl p-4 mb-8 flex items-start gap-4">
                    <ShieldCheck className="text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" size={20} />
                    <div>
                        <h4 className="text-sm font-black text-blue-900 dark:text-blue-100 uppercase tracking-widest mb-1">How Rankings Work</h4>
                        <p className="text-xs font-medium text-blue-800 dark:text-blue-300 leading-relaxed">
                            Rankings are determined by the <strong>Civic Impact Score</strong>, calculated via algorithmic validation of resolved reports, severity of issues, and officer acknowledgment rates. Raw volume or social engagement does not increase rank. False reports heavily penalize scores.
                        </p>
                    </div>
                </div>

                {/* Sub-Filters */}
                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-4 mb-4 border-b border-gray-200 dark:border-gray-800">
                    {["All Time", "This Month", "This Week"].map(filter => (
                        <button
                            key={filter}
                            onClick={() => setTimeFilter(filter)}
                            className={`shrink-0 px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${timeFilter === filter
                                    ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900'
                                    : 'bg-transparent text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                                }`}
                        >
                            {filter}
                        </button>
                    ))}
                    <div className="w-px h-6 bg-gray-300 dark:bg-gray-700 mx-2 self-center"></div>
                    {["My District", "Infrastructure", "Crime"].map(category => (
                        <button
                            key={category}
                            className="shrink-0 px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-blue-500 transition-all"
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Leaderboard Cards */}
                <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sortedContributors.map((contributor, idx) => (
                        <div key={contributor.id} className="relative">
                            {/* Rank Indicator (Top 3) */}
                            {idx < 3 && search === '' && (
                                <div className={`absolute -top-3 -left-3 w-8 h-8 rounded-full flex items-center justify-center text-white font-black text-xs z-10 shadow-lg ${idx === 0 ? 'bg-yellow-500' : idx === 1 ? 'bg-gray-400' : 'bg-amber-700'
                                    }`}>
                                    #{idx + 1}
                                </div>
                            )}
                            <ContributorCard
                                contributor={contributor}
                                onClick={setSelectedContributor}
                            />
                        </div>
                    ))}
                </section>

                {sortedContributors.length === 0 && (
                    <div className="py-20 text-center">
                        <AlertTriangle className="text-gray-400 mx-auto mb-4" size={32} />
                        <h3 className="text-lg font-black dark:text-white uppercase tracking-widest">No Validated Data Found</h3>
                        <p className="text-gray-500 max-w-sm mx-auto mt-2 text-sm font-medium">No contributors matching your criteria have sufficient validated civic impact.</p>
                    </div>
                )}
            </main>

            {/* Profile Modal Overlay */}
            <AnimatePresence>
                {selectedContributor && (
                    <ProfileModal
                        contributor={selectedContributor}
                        onClose={() => setSelectedContributor(null)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default SocialContributors;
