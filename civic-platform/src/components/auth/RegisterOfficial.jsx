import React, { useState } from 'react';
import { ArrowLeft, User, Briefcase, Building2, MapPin, Mail, Smartphone, Upload, CheckCircle, ShieldAlert } from 'lucide-react';

const RegisterOfficial = ({ onBack, onSubmit }) => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [fileName, setFileName] = useState('');

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setFileName(e.target.files[0].name);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitted(true);
        setTimeout(() => {
            onSubmit();
        }, 3000);
    };

    if (isSubmitted) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-white dark:bg-gray-950 px-6 text-center">
                <div className="w-24 h-24 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="text-blue-600 dark:text-blue-400 w-12 h-12" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Request Submitted</h2>
                <p className="text-gray-600 dark:text-gray-400 max-w-xs mx-auto">
                    Your account is under verification. You will be notified once it has been approved by the department administrator.
                </p>
                <p className="text-xs text-blue-600 font-bold mt-12 bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-full uppercase tracking-widest">
                    Verification Pending
                </p>
            </div>
        );
    }

    return (
        <div className="flex flex-col min-h-screen bg-white dark:bg-gray-950 px-6 py-8 md:max-w-md md:mx-auto">
            <div className="flex items-center gap-4 mb-8">
                <button onClick={onBack} className="p-2 -ml-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors text-gray-600 dark:text-gray-400">
                    <ArrowLeft size={24} />
                </button>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Official Registration</h2>
            </div>

            <div className="bg-orange-50 dark:bg-orange-950/20 border border-orange-100 dark:border-orange-900/30 p-4 rounded-2xl flex items-start gap-3 mb-8">
                <ShieldAlert className="text-orange-500 shrink-0" size={20} />
                <p className="text-xs text-orange-800 dark:text-orange-300 font-medium">
                    Access to official dashboards is restricted to verified government personnel only. All submissions are audited.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5">
                    <div className="space-y-1">
                        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Full Name</label>
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input required type="text" className="w-full py-3.5 pl-12 pr-4 bg-gray-50 dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 rounded-xl focus:border-blue-600 outline-none transition-all dark:text-white" placeholder="Name" />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Official Designation</label>
                        <div className="relative">
                            <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input required type="text" className="w-full py-3.5 pl-12 pr-4 bg-gray-50 dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 rounded-xl focus:border-blue-600 outline-none transition-all dark:text-white" placeholder="e.g. Ward Officer" />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Department</label>
                        <div className="relative">
                            <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input required type="text" className="w-full py-3.5 pl-12 pr-4 bg-gray-50 dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 rounded-xl focus:border-blue-600 outline-none transition-all dark:text-white" placeholder="e.g. Sanitation, PWD" />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Jurisdiction (Ward / District)</label>
                        <div className="relative">
                            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input required type="text" className="w-full py-3.5 pl-12 pr-4 bg-gray-50 dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 rounded-xl focus:border-blue-600 outline-none transition-all dark:text-white" placeholder="Ward 12" />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Government Email ID</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input required type="email" className="w-full py-3.5 pl-12 pr-4 bg-gray-50 dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 rounded-xl focus:border-blue-600 outline-none transition-all dark:text-white" placeholder="name@gov.in" />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Official ID Upload</label>
                        <div className="relative">
                            <label className="w-full py-8 border-2 border-dashed border-gray-100 dark:border-gray-800 rounded-xl bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 transition-colors">
                                <Upload className="text-gray-400 mb-2" size={24} />
                                <span className="text-xs font-semibold text-gray-500">{fileName || 'Click to upload ID Card'}</span>
                                <input type="file" className="hidden" onChange={handleFileChange} />
                            </label>
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all active:scale-[0.98] mt-4"
                >
                    Request Verification
                </button>
            </form>
        </div>
    );
};

export default RegisterOfficial;
