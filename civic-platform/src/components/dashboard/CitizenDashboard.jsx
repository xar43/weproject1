import React, { useState } from 'react';
import {
    Camera,
    MapPin,
    Bell,
    Search,
    ShieldCheck,
    Smartphone,
    AlertCircle,
    TrendingUp,
    Map as MapIcon,
    Users,
    ChevronRight,
    CheckCircle,
    Clock,
    AlertTriangle,
    Home,
    MessageSquare,
    User as UserIcon,
    Maximize2,
    Filter,
    ArrowUpRight,
    ShieldAlert,
    Building2,
    ArrowRight,
    X,
    Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const StatusPin = ({ color, top, left, label, onClick }) => (
    <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        onClick={onClick}
        className="absolute cursor-pointer group z-10"
        style={{ top: `${top}%`, left: `${left}%` }}
    >
        <div className={`w-5 h-5 rounded-full border-[3px] border-white shadow-xl ${color === 'red' ? 'bg-red-500' : color === 'yellow' ? 'bg-yellow-500' : 'bg-green-500'
            }`} />
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900/90 backdrop-blur-md text-white text-[10px] font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-all scale-95 group-hover:scale-100 whitespace-nowrap z-20 pointer-events-none">
            {label}
        </div>
    </motion.div>
);

const QuickActionButton = ({ icon: Icon, label, color = "blue", onClick }) => (
    <button onClick={onClick} className="flex flex-col items-center gap-2 min-w-[80px] group">
        <div className={`w-14 h-14 rounded-2xl bg-${color}-50 dark:bg-${color}-900/20 text-${color}-600 dark:text-${color}-400 flex items-center justify-center transition-all group-hover:scale-110 group-active:scale-95 border border-${color}-100 dark:border-${color}-800/50 shadow-sm`}>
            <Icon size={24} />
        </div>
        <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{label}</span>
    </button>
);

const NotificationItem = ({ type, title, time, status, distance, officer, escalation }) => (
    <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex gap-4 p-4 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
    >
        <div className={`w-10 h-10 rounded-xl shrink-0 flex items-center justify-center ${type === 'Crime' ? 'bg-red-50 dark:bg-red-900/20 text-red-600' : 'bg-blue-50 dark:bg-blue-900/20 text-blue-600'
            }`}>
            {type === 'Crime' ? <ShieldAlert size={18} /> : <AlertCircle size={18} />}
        </div>
        <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start mb-1">
                <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate">{title}</h4>
                <span className="text-[10px] text-gray-400 font-medium whitespace-nowrap ml-2">{time}</span>
            </div>
            <div className="flex flex-wrap gap-x-3 gap-y-1 items-center text-[10px] text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">
                <span className="flex items-center gap-1"><MapPin size={10} /> {distance}</span>
                <span className="flex items-center gap-1"><UserIcon size={10} /> {officer}</span>
                {escalation && <span className="text-orange-600 dark:text-orange-400 font-bold">● Escalated</span>}
            </div>
            <div className="mt-2 inline-block px-2 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-[9px] font-black uppercase tracking-widest text-gray-500">
                Status: {status}
            </div>
        </div>
    </motion.div>
);

const CitizenDashboard = ({ onReport }) => {
    const [activeTab, setActiveTab] = useState('home');
    const [selectedProblem, setSelectedProblem] = useState(null);

    const problems = {
        "Broken Mainline": {
            title: "Broken Water Mainline",
            desc: "Severe water leakage affecting Sector 12. Potential flooding risk.",
            time: "2h ago",
            risk: "High",
            eta: "4h 30m",
            dept: "Jal Board Noida",
            status: "In Processing",
            color: "red"
        },
        "Pothole Fix": {
            title: "Major Pothole - PWD Road",
            desc: "Hazardous pothole causing traffic delays and vehicle damage.",
            time: "5h ago",
            risk: "Medium",
            eta: "2 days",
            dept: "PWD Noida",
            status: "Verified",
            color: "yellow"
        },
        "Streetlight": {
            title: "Streetlight Restored - Lane 4",
            desc: "Full repair of 4 streetlights for improved night safety.",
            time: "1d ago",
            risk: "Low",
            eta: "Completed",
            dept: "Electricity Dept",
            status: "Resolved",
            color: "green"
        },
        "Illegal Dumping": {
            title: "Unauthorized Waste Dumping",
            desc: "Large pile of waste detected in empty plot. Sanitation risk.",
            time: "3h ago",
            risk: "Medium",
            eta: "6h",
            dept: "Sanitation Dept",
            status: "Assigned",
            color: "red"
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pb-24 font-sans text-gray-900 dark:text-gray-100 transition-colors duration-300">

            {/* 1. Header Area - REFINED with Blurred Map Background */}
            <section className="relative h-64 flex flex-col justify-end px-6 pb-8 overflow-hidden">
                {/* Background Map Overlay */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=2000"
                        alt="Map Background"
                        className="w-full h-full object-cover grayscale opacity-40 dark:opacity-20 blur-sm"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-50 via-gray-50/50 to-transparent dark:from-gray-950 dark:via-gray-950/50"></div>
                </div>

                <header className="relative z-10 flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <div className="w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-900 overflow-hidden border-2 border-blue-600 shadow-lg">
                                    <img src="https://i.pravatar.cc/200?u=citizen1" alt="Profile" />
                                </div>
                                <div className="absolute -bottom-1 -right-1 bg-green-500 w-5 h-5 rounded-full border-2 border-white dark:border-gray-900 flex items-center justify-center shadow-sm">
                                    <ShieldCheck className="text-white w-3 h-3" />
                                </div>
                            </div>
                            <div className="flex items-center gap-2 px-3 py-1 bg-white/50 dark:bg-gray-800/50 backdrop-blur-md rounded-full border border-white/20 dark:border-gray-700/50">
                                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                <span className="text-[10px] font-black uppercase tracking-widest text-gray-600 dark:text-gray-400">Verified Citizen</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <button className="w-11 h-11 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md text-gray-500 dark:text-gray-400 hover:text-blue-600 rounded-2xl flex items-center justify-center shadow-lg border border-white/20 dark:border-gray-700/50 transition-all">
                                <Bell size={20} />
                            </button>
                            <button className="w-11 h-11 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md text-gray-500 dark:text-gray-400 hover:text-blue-600 rounded-2xl flex items-center justify-center shadow-lg border border-white/20 dark:border-gray-700/50 transition-all">
                                <Search size={20} />
                            </button>
                        </div>
                    </div>

                    <div className="mt-2 text-left flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-black tracking-tight leading-tight dark:text-white">
                                Hello, <span className="text-blue-600">Arnav Varma</span>
                            </h2>
                            <div className="flex items-center gap-4 mt-2">
                                <p className="text-sm font-bold text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
                                    <MapPin size={16} className="text-blue-600" /> Ward 12, Greater Noida
                                </p>
                                <div className="h-4 w-[1px] bg-gray-300 dark:bg-gray-700"></div>
                                <button className="text-sm font-black text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1">
                                    Following 15 Officials <ChevronRight size={14} />
                                </button>
                            </div>
                        </div>

                        {/* Top Contributor Widget */}
                        <div
                            onClick={() => window.location.href = '/contributors'}
                            className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md rounded-2xl p-3 border border-blue-100 dark:border-blue-900/30 shadow-lg flex items-center gap-3 cursor-pointer hover:bg-white dark:hover:bg-gray-800 transition-colors w-fit"
                        >
                            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shrink-0 shadow-inner">
                                <ShieldCheck size={20} />
                            </div>
                            <div>
                                <p className="text-[9px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-0.5">Top Civic Contributor</p>
                                <div className="flex items-center gap-2">
                                    <h4 className="text-xs font-bold text-gray-900 dark:text-white">Arnav Varma</h4>
                                    <span className="text-[9px] text-gray-500 font-medium">9,450 Impact</span>
                                </div>
                            </div>
                            <ChevronRight size={16} className="text-gray-400 ml-2" />
                        </div>
                    </div>
                </header>
            </section>

            <main className="px-6 py-4 space-y-8">

                {/* 2. Quick Action Section - REFINED */}
                <section>
                    {/* Primary Large Button */}
                    <button
                        onClick={onReport}
                        className="w-full h-20 mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-[2rem] font-black text-lg flex items-center justify-center gap-4 shadow-xl shadow-blue-500/25 active:scale-[0.98] transition-all overflow-hidden relative group"
                    >
                        <div className="absolute inset-0 bg-white/10 w-1/2 -skew-x-12 -translate-x-full group-hover:translate-x-[250%] transition-transform duration-1000"></div>
                        <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
                            <Camera size={24} className="text-white" />
                        </div>
                        REPORT NEW ISSUE
                    </button>

                    {/* Secondary Quick Buttons (Horizontal Scroll) */}
                    <div className="flex overflow-x-auto gap-4 py-2 no-scrollbar">
                        <QuickActionButton icon={AlertCircle} label="My Issues" />
                        <QuickActionButton icon={MapPin} label="Nearby" color="orange" />
                        <QuickActionButton icon={ShieldAlert} label="Crime" color="red" />
                        <QuickActionButton icon={AlertTriangle} label="Infrastructure" color="yellow" />
                        <QuickActionButton
                            icon={ShieldAlert}
                            label="Issue Ledger"
                            color="indigo"
                            onClick={() => window.location.href = '/issue/ISSUE-8X421'}
                        />
                    </div>
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* 3. Map Overview Section - REFINED with Interaction */}
                    <section className="bg-white dark:bg-gray-900 rounded-[2.5rem] overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col h-[420px]">
                        <div className="p-5 flex justify-between items-center bg-gray-50/50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800">
                            <div>
                                <h3 className="font-bold text-sm tracking-tight flex items-center gap-2">
                                    <MapIcon className="text-blue-600" size={18} /> Interactive Area Map
                                </h3>
                                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">12 Active issues in your area</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button className="text-[10px] font-bold text-gray-600 dark:text-gray-300 uppercase tracking-widest bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-3 py-1.5 rounded-full flex items-center gap-1 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                                    Heatmap <Filter size={10} />
                                </button>
                                <button className="text-[10px] font-bold text-blue-600 uppercase tracking-widest bg-blue-50 dark:bg-blue-900/30 px-3 py-1.5 rounded-full flex items-center gap-1 hover:bg-blue-100 transition">
                                    Expand <Maximize2 size={10} />
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 relative bg-blue-50 dark:bg-gray-800 overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1524661135712-7400acefedaf?auto=format&fit=crop&q=80&w=800"
                                alt="Map Preview"
                                className="w-full h-full object-cover opacity-60 dark:opacity-40 grayscale"
                            />
                            <StatusPin color="red" top={30} left={40} label="High Alert: Broken Mainline" onClick={() => setSelectedProblem(problems["Broken Mainline"])} />
                            <StatusPin color="yellow" top={55} left={70} label="In Processing: Pothole Fix" onClick={() => setSelectedProblem(problems["Pothole Fix"])} />
                            <StatusPin color="green" top={20} left={65} label="Completed: Streetlight" onClick={() => setSelectedProblem(problems["Streetlight"])} />
                            <StatusPin color="red" top={70} left={25} label="High Alert: Illegal Dumping" onClick={() => setSelectedProblem(problems["Illegal Dumping"])} />

                            <AnimatePresence>
                                {selectedProblem && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 20 }}
                                        className="absolute inset-x-4 bottom-4 z-20"
                                    >
                                        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-blue-100 dark:border-blue-900/40 p-5">
                                            <div className="flex justify-between items-start mb-3">
                                                <div className="flex items-center gap-2">
                                                    <div className={`w-2 h-2 rounded-full bg-${selectedProblem.color}-500 animate-pulse`}></div>
                                                    <span className={`text-[10px] font-black uppercase tracking-widest text-${selectedProblem.color}-600 dark:text-${selectedProblem.color}-400`}>
                                                        {selectedProblem.status}
                                                    </span>
                                                </div>
                                                <button
                                                    onClick={() => setSelectedProblem(null)}
                                                    className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-gray-400 transition-colors"
                                                >
                                                    <X size={16} />
                                                </button>
                                            </div>
                                            <h4 className="font-black text-base dark:text-white mb-1">{selectedProblem.title}</h4>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 line-clamp-2">{selectedProblem.desc}</p>

                                            <div className="grid grid-cols-2 gap-3 pb-4 border-b border-gray-100 dark:border-gray-800">
                                                <div>
                                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Risk Level</p>
                                                    <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${selectedProblem.risk === 'High' ? 'bg-red-50 text-red-600' : 'bg-orange-50 text-orange-600'
                                                        }`}>
                                                        {selectedProblem.risk}
                                                    </span>
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">ETA Resolution</p>
                                                    <div className="flex items-center gap-1.5 text-xs font-black dark:text-gray-200">
                                                        <Clock size={12} className="text-blue-600" /> {selectedProblem.eta}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="pt-3 flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 bg-blue-50 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                                                        <Building2 size={16} className="text-blue-600 dark:text-blue-400" />
                                                    </div>
                                                    <span className="text-[11px] font-bold text-gray-600 dark:text-gray-300">{selectedProblem.dept}</span>
                                                </div>
                                                <button className="text-[11px] font-black text-blue-600 dark:text-blue-400 flex items-center gap-1 hover:underline">
                                                    Full Trace <ArrowUpRight size={14} />
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </section>

                    {/* 4. My Issue Summary Panel */}
                    <section className="bg-white dark:bg-gray-900 rounded-[2.5rem] p-6 border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col justify-between">
                        <div>
                            <h3 className="font-bold text-sm tracking-tight mb-6 flex items-center gap-2">
                                <TrendingUp className="text-blue-600" size={18} /> My Engagement Analytics
                            </h3>

                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-800">
                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest group">Total Reported</span>
                                    <div className="text-3xl font-black mt-1">28</div>
                                </div>
                                <div className="p-4 bg-green-50/50 dark:bg-green-900/10 rounded-2xl border border-green-100 dark:border-green-900/20">
                                    <span className="text-[10px] font-bold text-green-600 uppercase tracking-widest">Resolved</span>
                                    <div className="text-3xl font-black mt-1 text-green-600">22</div>
                                </div>
                                <div className="p-4 bg-orange-50/50 dark:bg-orange-900/10 rounded-2xl border border-orange-100 dark:border-orange-900/20">
                                    <span className="text-[10px] font-bold text-orange-600 uppercase tracking-widest">Pending</span>
                                    <div className="text-3xl font-black mt-1 text-orange-600">04</div>
                                </div>
                                <div className="p-4 bg-red-50/50 dark:bg-red-900/10 rounded-2xl border border-red-100 dark:border-red-900/20">
                                    <span className="text-[10px] font-bold text-red-600 uppercase tracking-widest">Escalated</span>
                                    <div className="text-3xl font-black mt-1 text-red-600">02</div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <div className="flex justify-between items-end mb-2">
                                        <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Issue Resolution Rate</span>
                                        <span className="text-lg font-black text-blue-600">78%</span>
                                    </div>
                                    <div className="h-3 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden border border-gray-200 dark:border-gray-700">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: '78%' }}
                                            transition={{ duration: 1, ease: 'easeOut' }}
                                            className="h-full bg-blue-600"
                                        />
                                    </div>
                                </div>

                                {/* Solver Identity Feature */}
                                <div className="bg-blue-50/50 dark:bg-blue-900/10 p-4 rounded-2xl border border-blue-100 dark:border-blue-800/30">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shrink-0">
                                            <Building2 className="text-white" size={20} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-0.5">Top Resolution Partner</p>
                                            <h4 className="text-sm font-black text-gray-900 dark:text-white">Municipal Corp of Noida (PWD)</h4>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                {/* 5 & 6. Notification Style Feeds -> Upgraded to Image-First & Detailed Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* 5. Trending Issues (Image-First) */}
                    <section className="bg-white dark:bg-gray-900 rounded-[2.5rem] overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col h-full">
                        <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                            <h3 className="font-bold text-sm tracking-tight flex items-center gap-2">
                                <TrendingUp className="text-blue-600" size={18} /> Trending in Your Area
                            </h3>
                            <select className="bg-gray-50 dark:bg-gray-800 text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg border-none outline-none text-gray-600 dark:text-gray-300">
                                <option>All</option>
                                <option>Crime</option>
                                <option>Infrastructure</option>
                            </select>
                        </div>
                        <div className="p-4 space-y-4 flex-1">
                            {/* Trending Card 1 */}
                            <div
                                onClick={() => navigate('/issue/ISSUE-8X421')}
                                className="bg-gray-50 dark:bg-gray-800/50 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-800 group cursor-pointer hover:shadow-lg transition-all"
                            >
                                <div className="h-40 relative overflow-hidden bg-gray-200 dark:bg-gray-700">
                                    <img src="https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=800" alt="Garbage Dump" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    <div className="absolute top-3 left-3 bg-red-500 text-white text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded">Crime / Hazard</div>
                                    <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-lg flex items-center gap-1">
                                        <TrendingUp size={12} className="text-yellow-400" /> 245 Upvotes
                                    </div>
                                </div>
                                <div className="p-4">
                                    <h4 className="font-bold text-gray-900 dark:text-white text-base mb-1 line-clamp-1">Massive Illegal Dumping Alert</h4>
                                    <div className="flex items-center justify-between mt-3">
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                                                <Building2 size={12} className="text-blue-600 dark:text-blue-400" />
                                            </div>
                                            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Assigned: Insp. Manish</span>
                                        </div>
                                        <span className="text-[10px] text-gray-400 font-bold">Just now</span>
                                    </div>
                                </div>
                            </div>

                            {/* Trending Card 2 */}
                            <div
                                onClick={() => navigate('/issue/ISSUE-8X421')}
                                className="bg-gray-50 dark:bg-gray-800/50 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-800 group cursor-pointer hover:shadow-lg transition-all"
                            >
                                <div className="h-40 relative overflow-hidden bg-gray-200 dark:bg-gray-700">
                                    <img src="https://images.unsplash.com/photo-1579227114347-15d08fc37cae?auto=format&fit=crop&q=80&w=800" alt="Pothole" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    <div className="absolute top-3 left-3 bg-yellow-500 text-white text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded">Infrastructure</div>
                                    <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-lg flex items-center gap-1">
                                        <TrendingUp size={12} className="text-yellow-400" /> 189 Upvotes
                                    </div>
                                </div>
                                <div className="p-4">
                                    <h4 className="font-bold text-gray-900 dark:text-white text-base mb-1 line-clamp-1">Dangerous Pothole Cluster</h4>
                                    <div className="flex items-center justify-between mt-3">
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                                                <Building2 size={12} className="text-blue-600 dark:text-blue-400" />
                                            </div>
                                            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Assigned: PWD Noida</span>
                                        </div>
                                        <span className="text-[10px] text-gray-400 font-bold">2h ago</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 6. Nearby Active Issues */}
                    <section className="bg-white dark:bg-gray-900 rounded-[2.5rem] overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col h-full">
                        <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                            <h3 className="font-bold text-sm tracking-tight flex items-center gap-2">
                                <MapPin className="text-blue-600" size={18} /> Nearby Active Issues
                            </h3>
                            <select className="bg-gray-50 dark:bg-gray-800 text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg border-none outline-none text-gray-600 dark:text-gray-300">
                                <option>Most Urgent</option>
                                <option>Closest</option>
                                <option>Oldest Unresolved</option>
                            </select>
                        </div>
                        <div className="divide-y divide-gray-50 dark:divide-gray-800 flex-1 overflow-y-auto">
                            {/* Item 1 */}
                            <div
                                onClick={() => navigate('/issue/ISSUE-8X421')}
                                className="p-5 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition cursor-pointer group"
                            >
                                <div className="flex justify-between items-start mb-2 group-hover:translate-x-1 transition-transform">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                                        <h4 className="font-bold text-sm dark:text-white">Water Leakage - Main Pipeline</h4>
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-red-600 bg-red-50 dark:bg-red-900/20 px-2 py-0.5 rounded">High Severity</span>
                                </div>
                                <div className="grid grid-cols-2 gap-2 mt-3">
                                    <div className="flex flex-col">
                                        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Distance</span>
                                        <span className="text-xs font-bold text-gray-700 dark:text-gray-300">1.9 km</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Time Pending</span>
                                        <span className="text-xs font-bold text-red-500">24+ hours</span>
                                    </div>
                                    <div className="flex flex-col col-span-2 mt-1">
                                        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Officer Assigned</span>
                                        <span className="text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1 whitespace-nowrap overflow-hidden text-ellipsis"><UserIcon size={10} /> Jal Board Noida</span>
                                    </div>
                                </div>
                            </div>

                            {/* Item 2 */}
                            <div className="p-5 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition cursor-pointer">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                                        <h4 className="font-bold text-sm dark:text-white">Streetlight Failure - Lane 4</h4>
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20 px-2 py-0.5 rounded">Medium</span>
                                </div>
                                <div className="grid grid-cols-2 gap-2 mt-3">
                                    <div className="flex flex-col">
                                        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Distance</span>
                                        <span className="text-xs font-bold text-gray-700 dark:text-gray-300">0.8 km</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Time Pending</span>
                                        <span className="text-xs font-bold text-gray-700 dark:text-gray-300">5 hours</span>
                                    </div>
                                    <div className="flex flex-col col-span-2 mt-1">
                                        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Officer Assigned</span>
                                        <span className="text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1 whitespace-nowrap overflow-hidden text-ellipsis"><UserIcon size={10} /> Sanitation Dept</span>
                                    </div>
                                </div>
                            </div>

                            {/* Item 3 */}
                            <div className="p-5 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition cursor-pointer">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                        <h4 className="font-bold text-sm dark:text-white">Vandalism in Public Garden</h4>
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded">Low</span>
                                </div>
                                <div className="grid grid-cols-2 gap-2 mt-3">
                                    <div className="flex flex-col">
                                        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Distance</span>
                                        <span className="text-xs font-bold text-gray-700 dark:text-gray-300">1.1 km</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Time Pending</span>
                                        <span className="text-xs font-bold text-gray-700 dark:text-gray-300">6 hours</span>
                                    </div>
                                    <div className="flex flex-col col-span-2 mt-1">
                                        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Officer Assigned</span>
                                        <span className="text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1 whitespace-nowrap overflow-hidden text-ellipsis"><UserIcon size={10} /> Circle Officer A</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                {/* 7. Accountability Highlights Section */}
                <section className="bg-gray-900 dark:bg-black rounded-[2.5rem] p-8 text-white shadow-2xl">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/20">
                            <ShieldCheck className="text-white" size={24} />
                        </div>
                        <div>
                            <h3 className="text-xl font-black tracking-tight">Accountability Feed</h3>
                            <p className="text-gray-400 text-xs">District Governance Statistics</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white/5 backdrop-blur-md rounded-3xl p-5 border border-white/10">
                            <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-3">Top Performing Official</p>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-full border-2 border-blue-500 overflow-hidden">
                                    <img src="https://i.pravatar.cc/100?u=officer1" alt="Officer" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-sm">Sunil Mehta</h4>
                                    <p className="text-[10px] text-gray-400">98% Res. Rate</p>
                                </div>
                            </div>
                            <div className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-[9px] font-black uppercase tracking-widest text-center">Fastest Resolver</div>
                        </div>

                        <div className="bg-white/5 backdrop-blur-md rounded-3xl p-5 border border-white/10 flex flex-col justify-center text-center">
                            <AlertTriangle className="text-orange-500 mx-auto mb-3" size={32} />
                            <h4 className="text-2xl font-black">12</h4>
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">SLA Breaches This Week</p>
                        </div>

                        <div className="bg-white/5 backdrop-blur-md rounded-3xl p-5 border border-white/10 flex flex-col justify-center text-center">
                            <Clock className="text-red-500 mx-auto mb-3" size={32} />
                            <h4 className="text-2xl font-black">08</h4>
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Delayed Issues (+7 Days)</p>
                        </div>
                    </div>
                </section>

                {/* 8 & 9. Community Feed Preview & Gov Directory */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* 8. Community Feed Preview */}
                    <section className="bg-white dark:bg-gray-900 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden flex flex-col h-full">
                        <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-gray-50/50 dark:bg-gray-800/50">
                            <h3 className="font-bold text-sm tracking-tight flex items-center gap-2">
                                <MessageSquare className="text-indigo-600" size={18} /> Community Discussions
                            </h3>
                        </div>
                        <div className="p-5 flex-1 flex flex-col justify-between">
                            <div className="space-y-4 mb-6">
                                {/* Comment Preview 1 */}
                                <div className="flex gap-3 items-start">
                                    <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 overflow-hidden shrink-0 mt-1">
                                        <img src="https://i.pravatar.cc/100?u=cit2" alt="User" />
                                    </div>
                                    <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-2xl rounded-tl-sm border border-gray-100 dark:border-gray-700/50">
                                        <p className="text-xs font-bold text-gray-900 dark:text-gray-100 mb-1">Rohan M. <span className="text-[9px] text-gray-400 font-normal ml-2">2h ago</span></p>
                                        <p className="text-xs text-gray-600 dark:text-gray-400">The new streetlight installation on Lane 4 is finally complete! Much safer now.</p>
                                    </div>
                                </div>
                                {/* Comment Preview 2 */}
                                <div className="flex gap-3 items-start">
                                    <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900 overflow-hidden shrink-0 mt-1">
                                        <img src="https://i.pravatar.cc/100?u=cit3" alt="User" />
                                    </div>
                                    <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-2xl rounded-tl-sm border border-gray-100 dark:border-gray-700/50">
                                        <p className="text-xs font-bold text-gray-900 dark:text-gray-100 mb-1">Priya S. <span className="text-[9px] text-gray-400 font-normal ml-2">5h ago</span></p>
                                        <p className="text-xs text-gray-600 dark:text-gray-400">Can anyone verify if the water pipeline issue in Sector 12 is fixed yet?</p>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => setActiveTab('comm')}
                                className="w-full bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 p-4 rounded-2xl font-black text-xs flex items-center justify-center gap-2 transition-all border border-indigo-100 dark:border-indigo-800/30"
                            >
                                VIEW FULL COMMUNITY FEED <ArrowRight size={16} />
                            </button>
                        </div>
                    </section>

                    {/* 9. Government Directory Access */}
                    <section className="bg-white dark:bg-gray-900 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden flex flex-col justify-between group cursor-pointer hover:border-blue-300 dark:hover:border-blue-700 transition">
                        <div className="p-8 pb-4">
                            <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-[2rem] flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white shadow-xl shadow-blue-500/10 transition-all duration-300">
                                <Users size={32} />
                            </div>
                            <h3 className="text-2xl font-black tracking-tight mb-2 dark:text-white">Government Directory</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Search, contact, and review all assigned officials and departments in your jurisdiction.</p>

                            <div className="flex gap-2 mb-6">
                                <span className="text-[10px] font-black uppercase tracking-widest bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-3 py-1.5 rounded-lg">Search by Name</span>
                                <span className="text-[10px] font-black uppercase tracking-widest bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-3 py-1.5 rounded-lg">By Department</span>
                            </div>
                        </div>
                        <div className="px-8 pb-8">
                            <button className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-black dark:hover:bg-gray-100 p-4 rounded-2xl font-black text-sm flex items-center justify-between transition-all shadow-xl">
                                VIEW ALL OFFICIALS
                                <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>
                        </div>
                    </section>
                </div>

            </main>

            {/* 10. Persistent FAB */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onReport}
                className="fixed bottom-28 right-6 w-16 h-16 bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center z-50 border-4 border-white dark:border-gray-900"
            >
                <Camera size={28} />
            </motion.button>

            {/* 11. Bottom Navigation Bar */}
            <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg border-t border-gray-100 dark:border-gray-800 px-6 flex items-center justify-between z-40">
                <BottomNavItem icon={Home} label="Home" active={activeTab === 'home'} onClick={() => setActiveTab('home')} />
                <BottomNavItem icon={MapIcon} label="Map" active={activeTab === 'map'} onClick={() => setActiveTab('map')} />
                <div className="relative -top-3 w-14 h-14 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center border-4 border-gray-50 dark:border-gray-950">
                    <Camera className="text-gray-400" size={24} />
                </div>
                <BottomNavItem icon={MessageSquare} label="Community" active={activeTab === 'comm'} onClick={() => setActiveTab('comm')} />
                <BottomNavItem icon={UserIcon} label="Profile" active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} />
            </nav>
        </div>
    );
};

const BottomNavItem = ({ icon: Icon, label, active, onClick }) => (
    <button onClick={onClick} className="flex flex-col items-center gap-1 transition-all">
        <Icon size={24} className={active ? 'text-blue-600' : 'text-gray-400'} />
        <span className={`text-[8px] font-black uppercase tracking-widest ${active ? 'text-blue-600' : 'text-gray-400'}`}>{label}</span>
    </button>
);

export default CitizenDashboard;
