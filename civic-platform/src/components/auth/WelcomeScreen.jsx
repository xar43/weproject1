import React from 'react';
import { ShieldCheck, ArrowRight, UserCircle, LogIn } from 'lucide-react';

const WelcomeScreen = ({ onLogin, onCreateAccount, onGuest }) => {
    return (
        <div className="flex flex-col min-h-screen bg-white dark:bg-gray-950 px-6 py-12 md:max-w-md md:mx-auto">
            {/* Top Header / Logo Area */}
            <div className="flex flex-col items-center mt-12 mb-16 text-center">
                <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/20 mb-6">
                    <ShieldCheck className="text-white w-12 h-12" />
                </div>
                <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                    CivicConnect
                </h1>
                <p className="text-blue-600 font-bold mt-2 tracking-widest text-sm uppercase">
                    Report. Track. Hold Accountable.
                </p>
                <p className="mt-8 text-gray-600 dark:text-gray-400 text-base leading-relaxed max-w-xs">
                    A transparent civic issue reporting platform connecting citizens and government authorities.
                </p>
            </div>

            {/* Buttons Area */}
            <div className="flex flex-col gap-4 mt-auto">
                <button
                    onClick={onLogin}
                    className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-lg shadow-blue-600/20"
                >
                    <LogIn size={20} />
                    Login
                </button>

                <button
                    onClick={onCreateAccount}
                    className="w-full py-4 bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 text-blue-600 dark:text-blue-400 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98] hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                    Create Account
                </button>

                <button
                    onClick={onGuest}
                    className="w-full py-4 text-gray-500 dark:text-gray-500 font-semibold flex items-center justify-center gap-2 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
                >
                    Continue as Guest
                    <ArrowRight size={16} />
                </button>
            </div>

            {/* Footer / Legal Area */}
            <div className="mt-16 text-center">
                <div className="flex justify-center gap-4 text-sm font-medium text-blue-600 dark:text-blue-400 mb-6">
                    <a href="#" className="hover:underline">Privacy Policy</a>
                    <span className="text-gray-300 dark:text-gray-700 px-1 text-xs">•</span>
                    <a href="#" className="hover:underline">Terms of Service</a>
                </div>
                <p className="text-[10px] text-gray-400 dark:text-gray-600 leading-tight uppercase tracking-wider">
                    Compliance Notice: This platform adheres to standard G2C security protocols and national data protection guidelines.
                </p>
            </div>
        </div>
    );
};

export default WelcomeScreen;
