import React, { useState } from 'react';
import { ArrowLeft, User, Smartphone, Mail, Map, ChevronDown, CheckCircle, Info, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const RegisterCitizen = ({ onBack, onSuccess }) => {
    const [formData, setFormData] = useState({
        name: '',
        mobile: '',
        email: '',
        location: '',
        aadhaar: '',
        agree: false
    });
    const [isSuccess, setIsSuccess] = useState(false);
    const [showInfo, setShowInfo] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock registration logic
        setIsSuccess(true);
        setTimeout(() => {
            onSuccess();
        }, 2000);
    };

    if (isSuccess) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-white dark:bg-gray-950 px-6 text-center">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-6"
                >
                    <CheckCircle className="text-green-600 dark:text-green-400 w-12 h-12" />
                </motion.div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Account Created!</h2>
                <p className="text-gray-600 dark:text-gray-400">Your account has been created successfully.</p>
                <p className="text-sm text-gray-400 mt-8">Redirecting you to onboarding...</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col min-h-screen bg-white dark:bg-gray-950 px-6 py-8 md:max-w-md md:mx-auto">
            <div className="flex items-center gap-4 mb-8">
                <button onClick={onBack} className="p-2 -ml-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors text-gray-600 dark:text-gray-400">
                    <ArrowLeft size={24} />
                </button>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Create Your Account</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1">
                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Full Name</label>
                    <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            required
                            className="w-full py-4 pl-12 pr-4 bg-gray-50 dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 rounded-2xl focus:border-blue-600 outline-none transition-all dark:text-white"
                            placeholder="John Doe"
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Mobile Number</label>
                    <div className="relative">
                        <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="tel"
                            required
                            className="w-full py-4 pl-12 pr-4 bg-gray-50 dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 rounded-2xl focus:border-blue-600 outline-none transition-all dark:text-white"
                            placeholder="00000 00000"
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Email <span className="text-gray-400 font-normal">(Optional)</span></label>
                    <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="email"
                            className="w-full py-4 pl-12 pr-4 bg-gray-50 dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 rounded-2xl focus:border-blue-600 outline-none transition-all dark:text-white"
                            placeholder="alex@example.com"
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">City / District</label>
                    <div className="relative">
                        <Map className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <select className="w-full py-4 pl-12 pr-4 bg-gray-50 dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 rounded-2xl focus:border-blue-600 outline-none appearance-none transition-all dark:text-white">
                            <option value="">Select City</option>
                            <option value="delhi">Delhi</option>
                            <option value="mumbai">Mumbai</option>
                            <option value="bangalore">Bangalore</option>
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
                    </div>
                </div>

                <div className="pt-4">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="h-px flex-1 bg-gray-100 dark:bg-gray-800"></div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2">Identity Verification (Optional)</span>
                        <div className="h-px flex-1 bg-gray-100 dark:bg-gray-800"></div>
                    </div>
                    <input
                        type="text"
                        className="w-full py-4 px-4 bg-gray-50 dark:bg-gray-900 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-2xl focus:border-blue-600 outline-none transition-all dark:text-white"
                        placeholder="Aadhaar Number (12 Digits)"
                    />
                </div>

                {/* Expandable Info */}
                <div className="border border-blue-50 dark:border-blue-900/30 bg-blue-50/30 dark:bg-blue-900/10 rounded-2xl overflow-hidden">
                    <button
                        type="button"
                        onClick={() => setShowInfo(!showInfo)}
                        className="w-full p-4 flex items-center justify-between text-left"
                    >
                        <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-sm">
                            <Info size={16} />
                            Why we need this information?
                        </div>
                        <ChevronDown className={`text-blue-400 transition-transform ${showInfo ? 'rotate-180' : ''}`} size={16} />
                    </button>
                    <AnimatePresence>
                        {showInfo && (
                            <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: "auto" }}
                                exit={{ height: 0 }}
                                className="px-4 pb-4"
                            >
                                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                                    We use your location and identity to ensure reports are genuine and to route them to the correct local authorities. Your data is encrypted and never shared with third parties.
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="flex items-start gap-3 py-2 px-1">
                    <input type="checkbox" required className="mt-1 w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                    <p className="text-xs text-gray-500 leading-relaxed">
                        I agree to the <a href="#" className="text-blue-600 font-bold hover:underline">Terms of Service</a> and <a href="#" className="text-blue-600 font-bold hover:underline">Privacy Policy</a>.
                    </p>
                </div>

                <button
                    type="submit"
                    className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold transition-all active:scale-[0.98] shadow-lg shadow-blue-600/20"
                >
                    Create Account
                </button>
            </form>
        </div>
    );
};

export default RegisterCitizen;
