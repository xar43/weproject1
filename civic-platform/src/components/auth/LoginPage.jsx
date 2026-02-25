import React, { useState, useEffect } from 'react';
import { ArrowLeft, Lock, Smartphone, Fingerprint, ShieldCheck, AlertCircle } from 'lucide-react';
import OTPInput from './OTPInput';

const LoginPage = ({ onBack, onSuccess, onOfficialLogin }) => {
    const [mobileNumber, setMobileNumber] = useState('');
    const [step, setStep] = useState('input'); // 'input' or 'otp'
    const [timer, setTimer] = useState(30);
    const [isOfficial, setIsOfficial] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        let interval;
        if (step === 'otp' && timer > 0) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [step, timer]);

    const handleSendOTP = (e) => {
        e.preventDefault();
        if (mobileNumber.length < 10) {
            setError('Please enter a valid 10-digit mobile number');
            return;
        }
        setError('');
        // Mock API call
        setStep('otp');
        setTimer(30);
    };

    const handleVerifyOTP = (otp) => {
        if (otp === '123456') { // Mock success
            onSuccess();
        } else {
            setError('Invalid OTP. Please try again.');
        }
    };

    const handleResend = () => {
        if (timer === 0) {
            setTimer(30);
            setError('');
            // Mock API call
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-white dark:bg-gray-950 px-6 py-8 md:max-w-md md:mx-auto">
            {/* Top Bar */}
            <div className="flex items-center gap-4 mb-10">
                <button
                    onClick={onBack}
                    className="p-2 -ml-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors text-gray-600 dark:text-gray-400"
                >
                    <ArrowLeft size={24} />
                </button>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Login</h2>
            </div>

            {step === 'input' ? (
                <form onSubmit={handleSendOTP} className="space-y-8">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                            Mobile Number
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pr-3 pointer-events-none border-r dark:border-gray-800 my-3">
                                <span className="text-gray-500 font-medium">+91</span>
                            </div>
                            <input
                                type="tel"
                                maxLength="10"
                                value={mobileNumber}
                                onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ''))}
                                placeholder="00000 00000"
                                className="w-full py-4 pl-16 pr-4 bg-gray-50 dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 rounded-2xl text-lg font-semibold tracking-wider text-gray-900 dark:text-white focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-all placeholder:text-gray-400"
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Login as Government Official</span>
                        <button
                            type="button"
                            onClick={() => setIsOfficial(!isOfficial)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${isOfficial ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-700'}`}
                        >
                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isOfficial ? 'translate-x-6' : 'translate-x-1'}`} />
                        </button>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-lg shadow-blue-600/20"
                    >
                        <Lock size={18} />
                        Send OTP
                    </button>
                </form>
            ) : (
                <div className="space-y-8">
                    <div className="text-center">
                        <p className="text-gray-600 dark:text-gray-400">
                            OTP sent to <span className="font-bold text-gray-900 dark:text-white">+91 {mobileNumber}</span>
                        </p>
                        <button
                            onClick={() => setStep('input')}
                            className="text-blue-600 text-sm font-bold mt-1 hover:underline"
                        >
                            Change Mobile Number
                        </button>
                    </div>

                    <OTPInput onComplete={handleVerifyOTP} />

                    {error && (
                        <div className="flex items-center gap-2 text-red-500 bg-red-50 dark:bg-red-900/20 p-3 rounded-xl border border-red-100 dark:border-red-900/30">
                            <AlertCircle size={18} />
                            <p className="text-sm font-medium">{error}</p>
                        </div>
                    )}

                    <div className="text-center">
                        {timer > 0 ? (
                            <p className="text-sm text-gray-500">Resend OTP in <span className="font-bold text-blue-600">{timer}s</span></p>
                        ) : (
                            <button
                                onClick={handleResend}
                                className="text-blue-600 font-bold text-sm hover:underline"
                            >
                                Resend OTP
                            </button>
                        )}
                    </div>
                </div>
            )}

            {/* Biometric Mock */}
            <div className="mt-12 p-8 border-2 border-dashed border-gray-100 dark:border-gray-800 rounded-3xl flex flex-col items-center justify-center text-center">
                <Fingerprint size={48} className="text-gray-300 dark:text-gray-700 mb-4" />
                <p className="text-sm text-gray-500 mb-4">Biometric login is available for trusted devices</p>
                <button className="text-blue-600 font-bold text-sm hover:underline">Enable Biometrics</button>
            </div>

            {/* Security Indicator */}
            <div className="mt-auto pt-8 flex items-center justify-center gap-2 text-gray-400">
                <ShieldCheck size={16} />
                <span className="text-[10px] font-semibold uppercase tracking-widest">Your data is encrypted and secure</span>
            </div>
        </div>
    );
};

export default LoginPage;
