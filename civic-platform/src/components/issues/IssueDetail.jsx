import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    AlertTriangle, Camera, MapPin, Clock, ShieldCheck, User,
    MessageSquare, ThumbsUp, ChevronLeft, Building2, CheckCircle,
    AlertCircle, Search, ShieldAlert, Zap, Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock DB Fetch based on ID
const MOCK_ISSUES_DB = {
    "ISSUE-8X421": {
        id: "ISSUE-8X421",
        title: "Massive Illegal Dumping Alert",
        category: "Crime / Hazard",
        subcategory: "Unauthorized Dumping",
        severity: "Critical",
        status: "Escalated",
        reportedAt: new Date(Date.now() - 34 * 60 * 60 * 1000).toISOString(), // 34 hours ago
        reporterId: "anonymous_hash_9x2",
        isAnonymous: true,
        isVerifiedReporter: true,
        address: "Empty Plot near Block B, Sector 12",
        ward: "Ward 12",
        district: "Greater Noida",
        department: "Sanitation & Health",
        officerAssigned: { name: "Insp. Manish Kumar", designation: "Zonal Sanitation Inspector" },
        reassignmentHistory: [],
        slaLimitHours: 24, // High severity requires fast action
        escalationLevel: 2,
        escalationHistory: [
            { level: 1, to: "Dept. Head", time: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString() }
        ],
        evidenceImages: [
            "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1620021614264-77f68c347fde?auto=format&fit=crop&q=80&w=800"
        ],
        resolutionImages: [],
        timeline: [
            { type: "Reported", time: new Date(Date.now() - 34 * 60 * 60 * 1000).toISOString(), by: "Citizen (Verified)" },
            { type: "Acknowledged", time: new Date(Date.now() - 28 * 60 * 60 * 1000).toISOString(), by: "Insp. Manish Kumar", comment: "Locating the exact plot. Team dispatched for preliminary check." },
            { type: "Escalated", time: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(), by: "System", comment: "SLA Breached (24h). Escalated to Level 1 (Dept. Head)." },
            { type: "In Progress", time: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(), by: "Dept. Head", comment: "Deploying heavy machinery for clearance." }
        ],
        stats: { upvotes: 245, comments: 18, viewCount: 1204 }
    }
};

const IssueDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [issue, setIssue] = useState(MOCK_ISSUES_DB["ISSUE-8X421"]); // In reality, fetch by `id`
    const [currentUserRole, setCurrentUserRole] = useState('citizen'); // Toggle for testing: 'citizen' | 'officer'
    const [activeTab, setActiveTab] = useState('timeline'); // 'timeline' | 'evidence' | 'community'

    if (!issue) return <div className="p-8 text-center bg-gray-50 min-h-screen">Loading or Issue Not Found...</div>;

    const timeSinceReported = Math.floor((new Date() - new Date(issue.reportedAt)) / (1000 * 60 * 60)); // hours
    const isSlaBreached = timeSinceReported > issue.slaLimitHours;
    const timeOverdue = Math.max(0, timeSinceReported - issue.slaLimitHours);

    // Color/Visual mapping for Severity
    const getSeverityStyles = (severity) => {
        switch (severity) {
            case 'Critical': return 'bg-red-500 text-white';
            case 'High': return 'bg-orange-500 text-white';
            case 'Medium': return 'bg-yellow-400 text-yellow-900';
            case 'Low': return 'bg-green-500 text-white';
            default: return 'bg-gray-500 text-white';
        }
    };

    // Mapping for Status Colors
    const getStatusColor = (status) => {
        switch (status) {
            case 'Reported': return 'text-gray-500 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700';
            case 'Acknowledged': return 'text-blue-600 bg-blue-50 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800';
            case 'In Progress': return 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/30 border-yellow-200 dark:border-yellow-800';
            case 'Escalated': return 'text-red-500 bg-red-50 dark:bg-red-900/30 border-red-200 dark:border-red-800';
            case 'Resolved': return 'text-green-600 bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-800';
            default: return 'text-gray-500 bg-gray-50 dark:bg-gray-800 border-gray-200';
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pb-24 font-sans text-gray-900 dark:text-gray-100 transition-colors duration-300">

            {/* Header / Navigation */}
            <nav className="sticky top-0 z-40 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate(-1)}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition text-gray-500 dark:text-gray-400"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <div>
                        <h1 className="text-xl font-black flex items-center gap-2">
                            {issue.id} <span className="text-[10px] bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded-sm tracking-widest uppercase">ID</span>
                        </h1>
                    </div>
                </div>

                {/* Role Toggle (For Demo Purposes) */}
                <select
                    value={currentUserRole}
                    onChange={(e) => setCurrentUserRole(e.target.value)}
                    className="text-xs bg-gray-100 dark:bg-gray-800 border-none outline-none px-3 py-1.5 rounded-lg font-bold text-gray-600 dark:text-gray-300"
                >
                    <option value="citizen">View as Citizen</option>
                    <option value="officer">View as Officer</option>
                </select>
            </nav>

            <main className="max-w-4xl mx-auto px-6 py-8 space-y-8">

                {/* 1. Top Section - Issue Overview */}
                <section className="bg-white dark:bg-gray-900 rounded-[2.5rem] p-8 border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden">
                    {/* Escalation Top Border Warning */}
                    {issue.status === 'Escalated' && (
                        <div className="absolute top-0 left-0 right-0 h-2 bg-red-500 animate-pulse"></div>
                    )}

                    <div className="flex flex-wrap gap-2 mb-4">
                        <span className={`px-3 py-1 rounded-sm text-[10px] font-black uppercase tracking-widest ${getSeverityStyles(issue.severity)}`}>
                            {issue.severity} Severity
                        </span>
                        <span className="px-3 py-1 rounded-sm text-[10px] font-black uppercase tracking-widest bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
                            {issue.category} • {issue.subcategory}
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-4xl font-black tracking-tight leading-tight mb-4 dark:text-white">
                        {issue.title}
                    </h2>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pb-6 border-b border-gray-100 dark:border-gray-800">
                        <div className={`px-4 py-2 rounded-2xl border-2 flex items-center gap-2 text-sm font-black uppercase tracking-widest ${getStatusColor(issue.status)}`}>
                            {issue.status === 'Resolved' ? <CheckCircle size={18} /> :
                                issue.status === 'Escalated' ? <Zap size={18} /> : <AlertTriangle size={18} />}
                            {issue.status}
                        </div>

                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Time Elapsed</span>
                            <span className="text-sm font-bold flex items-center gap-1">
                                <Clock size={14} className="text-blue-500" />
                                {timeSinceReported} hours ago
                            </span>
                        </div>

                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Exact Timestamp</span>
                            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                {new Date(issue.reportedAt).toLocaleString()}
                            </span>
                        </div>
                    </div>

                    {/* Transparency & Safety Indicators */}
                    <div className="mt-5 flex gap-3">
                        {issue.isVerifiedReporter && (
                            <div className="flex items-center gap-1.5 text-xs font-bold text-green-600 bg-green-50 dark:bg-green-900/20 px-3 py-1.5 rounded-lg border border-green-100 dark:border-green-800">
                                <ShieldCheck size={14} /> Verified Citizen Report
                            </div>
                        )}
                        {issue.isAnonymous && (
                            <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 px-3 py-1.5 rounded-lg border border-indigo-100 dark:border-indigo-800">
                                <Lock size={14} /> Identity Protected
                            </div>
                        )}
                        {issue.category.includes('Crime') && (
                            <div className="flex items-center gap-1.5 text-xs font-bold text-red-600 bg-red-50 dark:bg-red-900/20 px-3 py-1.5 rounded-lg border border-red-100 dark:border-red-800">
                                <ShieldAlert size={14} /> Official Investigation
                            </div>
                        )}
                    </div>
                </section>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Left Column (Main Content) */}
                    <div className="md:col-span-2 space-y-8">

                        {/* 2 & 4. Tab Navigation (Timeline / Evidence / Interaction) */}
                        <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] p-2 border border-gray-100 dark:border-gray-800 shadow-sm flex overflow-x-auto no-scrollbar">
                            {['timeline', 'evidence', 'interaction'].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`flex-1 min-w-[120px] py-4 rounded-3xl text-sm font-black uppercase tracking-widest transition-all ${activeTab === tab
                                            ? 'bg-blue-600 text-white shadow-lg'
                                            : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800'
                                        }`}
                                >
                                    {tab === 'interaction' ? (currentUserRole === 'officer' ? 'Officer Panel' : 'Community') : tab}
                                </button>
                            ))}
                        </div>

                        {/* Immutable Status Timeline (Core Feature) */}
                        {activeTab === 'timeline' && (
                            <section className="bg-white dark:bg-gray-900 rounded-[2.5rem] p-8 border border-gray-100 dark:border-gray-800 shadow-sm">
                                <div className="flex justify-between items-center mb-8 border-b border-gray-100 dark:border-gray-800 pb-4">
                                    <div>
                                        <h3 className="font-bold text-lg flex items-center gap-2 dark:text-white">
                                            <ShieldCheck className="text-blue-600" /> Immutable Audit Ledger
                                        </h3>
                                        <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mt-1">Blockchain-verified status history</p>
                                    </div>
                                </div>

                                <div className="relative border-l-2 border-gray-200 dark:border-gray-700 ml-4 space-y-8 pb-4">
                                    {issue.timeline.map((event, idx) => (
                                        <div key={idx} className="relative pl-8">
                                            {/* Timeline Node */}
                                            <div className={`absolute top-0 -left-[11px] w-5 h-5 rounded-full border-4 border-white dark:border-gray-900 bg-${event.type === 'Reported' ? 'blue' :
                                                    event.type === 'Escalated' ? 'red' :
                                                        event.type === 'Resolved' ? 'green' : 'yellow'
                                                }-500 shadow-sm`}></div>

                                            <div className="flex flex-wrap items-end gap-3 mb-1">
                                                <h4 className={`text-base font-black ${event.type === 'Escalated' ? 'text-red-500' : 'text-gray-900 dark:text-white'
                                                    }`}>{event.type}</h4>
                                                <span className="text-[10px] font-bold text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-sm">
                                                    {new Date(event.time).toLocaleString()}
                                                </span>
                                            </div>

                                            <p className="text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1.5 mb-2">
                                                {event.by === 'System' ? <ShieldAlert size={12} /> : <User size={12} />} By {event.by}
                                            </p>

                                            {event.comment && (
                                                <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700/50 mt-2">
                                                    <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed font-medium">"{event.comment}"</p>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Visual Evidence Section */}
                        {activeTab === 'evidence' && (
                            <section className="bg-white dark:bg-gray-900 rounded-[2.5rem] p-8 border border-gray-100 dark:border-gray-800 shadow-sm space-y-6">
                                <div>
                                    <h3 className="font-bold text-lg mb-2 dark:text-white">Uploaded Evidence</h3>
                                    <p className="text-xs text-gray-500">Original high-resolution uploads from reporter.</p>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {issue.evidenceImages.map((src, idx) => (
                                        <div key={idx} className="relative aspect-video rounded-2xl overflow-hidden bg-gray-100 group">
                                            <img src={src} alt="Evidence" className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                                                <button className="bg-white/90 text-gray-900 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest">Zoom Image</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {issue.resolutionImages.length > 0 && (
                                    <div className="pt-6 border-t border-gray-100 dark:border-gray-800">
                                        <h3 className="font-bold text-lg text-green-600 mb-4 flex items-center gap-2"><CheckCircle /> Official Resolution Proof</h3>
                                        {/* Proof gallery would go here */}
                                    </div>
                                )}
                            </section>
                        )}

                        {/* Role-Based Interaction */}
                        {activeTab === 'interaction' && (
                            <section className="bg-white dark:bg-gray-900 rounded-[2.5rem] p-8 border border-gray-100 dark:border-gray-800 shadow-sm">
                                {currentUserRole === 'officer' ? (
                                    // 6. Officer Panel
                                    <div className="space-y-6">
                                        <h3 className="font-bold text-xl text-blue-600 flex items-center gap-2 border-b border-gray-100 pb-4"><Building2 /> Official Response Panel</h3>

                                        <div>
                                            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-2">Update Status Log</label>
                                            <select className="w-full p-4 bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-2xl outline-none font-bold text-sm">
                                                <option>Acknowledge Issue</option>
                                                <option>Mark In-Progress</option>
                                                <option>Submit Resolution Proof</option>
                                                <option>Reject / Invalid</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-2">Official Immutable Comment</label>
                                            <textarea
                                                className="w-full p-4 bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-2xl outline-none min-h-[120px] text-sm font-medium"
                                                placeholder="Provide detailed update or reason for rejection. This will be publicly logged."
                                            ></textarea>
                                        </div>

                                        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-2xl font-black text-lg transition-colors">
                                            COMMIT UPDATE TO LEDGER
                                        </button>
                                    </div>
                                ) : (
                                    // 7. Community & Citizen Panel
                                    <div className="space-y-6">
                                        <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-6">
                                            <div className="flex items-center gap-4">
                                                <button className="flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-xl text-sm font-black hover:bg-blue-100 transition">
                                                    <ThumbsUp size={18} /> {issue.stats.upvotes}
                                                </button>
                                                <span className="text-xs text-gray-500 font-bold">{issue.stats.comments} Public Comments</span>
                                            </div>
                                            <button className="text-xs font-black text-gray-400 hover:text-red-500 uppercase tracking-widest flex items-center gap-1">
                                                <br /> Report Abuse
                                            </button>
                                        </div>

                                        <div className="space-y-4">
                                            {/* Add Comment */}
                                            <div className="flex gap-4">
                                                <div className="w-10 h-10 rounded-full bg-gray-200 shrink-0 overflow-hidden"><img src="https://i.pravatar.cc/100?u=me" /></div>
                                                <input type="text" placeholder="Add verified public comment..." className="flex-1 bg-gray-50 dark:bg-gray-800 rounded-2xl px-4 py-2 outline-none border border-gray-200 dark:border-gray-700 text-sm" />
                                            </div>
                                            {/* Fake data mapping for comments would go here */}
                                        </div>
                                    </div>
                                )}
                            </section>
                        )}
                    </div>

                    {/* Right Column (Sidebar) */}
                    <div className="space-y-6">

                        {/* 5. Escalation System Panel */}
                        <section className="bg-gray-900 border border-gray-800 rounded-[2.5rem] p-6 text-white shadow-2xl relative overflow-hidden">
                            {/* Background SLA Graphic */}
                            <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
                                <Clock size={150} />
                            </div>

                            <h3 className="font-black text-sm uppercase tracking-widest text-gray-400 mb-6 flex items-center gap-2">
                                <Zap size={16} className={isSlaBreached ? "text-red-500" : "text-yellow-500"} /> Accountability Engine
                            </h3>

                            <div className="mb-6">
                                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Service Level Agreement (SLA)</p>
                                {isSlaBreached ? (
                                    <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-4 flex flex-col items-center justify-center text-center">
                                        <h4 className="text-3xl font-black text-red-500 mb-1">BREACHED</h4>
                                        <p className="text-[10px] font-bold text-red-400 uppercase tracking-widest">Overdue by {timeOverdue} hours</p>
                                    </div>
                                ) : (
                                    <div className="bg-blue-500/20 border border-blue-500/50 rounded-xl p-4 flex flex-col items-center justify-center text-center">
                                        <h4 className="text-3xl font-black text-blue-400 mb-1">{issue.slaLimitHours - timeSinceReported}h</h4>
                                        <p className="text-[10px] font-bold text-blue-300 uppercase tracking-widest">Remaining for Resolution</p>
                                    </div>
                                )}
                            </div>

                            <div>
                                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">Current Escalation Tree</p>
                                <div className="space-y-2">
                                    <div className={`p-3 rounded-xl border flex justify-between items-center text-xs font-black ${issue.escalationLevel === 0 ? 'bg-white/10 border-white/20' : 'bg-gray-800/50 border-gray-700 text-gray-500'}`}>
                                        <span>L0: Assigned Officer</span>
                                        {issue.escalationLevel > 0 && <CheckCircle size={14} className="text-green-500" />}
                                    </div>
                                    <div className={`p-3 rounded-xl border flex justify-between items-center text-xs font-black ${issue.escalationLevel === 1 ? 'bg-red-500/20 border-red-500/50 text-red-400' : issue.escalationLevel > 1 ? 'bg-gray-800/50 border-gray-700 text-gray-500' : 'border-gray-800 text-gray-600'}`}>
                                        <span className="flex items-center gap-2">L1: Dept. Head <AlertCircle size={14} /></span>
                                        {issue.escalationLevel > 1 && <CheckCircle size={14} className="text-green-500" />}
                                    </div>
                                    <div className={`p-3 rounded-xl border flex justify-between items-center text-xs font-black ${issue.escalationLevel === 2 ? 'bg-red-500/20 border-red-500/50 text-red-400' : 'border-gray-800 text-gray-600'}`}>
                                        <span className="flex items-center gap-2">L2: District Authority <AlertCircle size={14} /></span>
                                        {issue.escalationLevel === 2 && <span className="animate-pulse bg-red-500 w-2 h-2 rounded-full"></span>}
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* 3. Location & Jurisdiction Panel */}
                        <section className="bg-white dark:bg-gray-900 rounded-[2.5rem] p-6 border border-gray-100 dark:border-gray-800 shadow-sm">
                            <h3 className="font-bold text-sm tracking-tight mb-4 flex items-center gap-2 dark:text-white">
                                <Building2 className="text-blue-600" size={18} /> Jurisdiction mapping
                            </h3>

                            <div className="aspect-video bg-gray-200 dark:bg-gray-800 rounded-2xl mb-4 overflow-hidden relative border border-gray-100 dark:border-gray-700">
                                <img src="https://images.unsplash.com/photo-1524661135712-7400acefedaf?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-60 grayscale" />
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-red-500 animate-bounce">
                                    <MapPin size={32} />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div>
                                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Pin Location</p>
                                    <p className="text-xs font-medium dark:text-gray-300">{issue.address}</p>
                                </div>
                                <div>
                                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Zone / Ward</p>
                                    <p className="text-xs font-black text-blue-600">{issue.ward} , {issue.district}</p>
                                </div>
                                <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 mt-2">
                                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">Officer Assigned (L0)</p>
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center shrink-0"><User size={14} className="text-blue-600" /></div>
                                        <div>
                                            <p className="text-sm font-black dark:text-white">{issue.officerAssigned.name}</p>
                                            <p className="text-[10px] text-gray-500">{issue.officerAssigned.designation}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                    </div>
                </div>

            </main>
        </div>
    );
};

export default IssueDetail;
