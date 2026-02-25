import React, { useRef, useState, useEffect } from 'react';

const OTPInput = ({ length = 6, onComplete }) => {
    const [otp, setOtp] = useState(new Array(length).fill(""));
    const inputRefs = useRef([]);

    useEffect(() => {
        if (inputRefs.current[0]) {
            inputRefs.current[0].focus();
        }
    }, []);

    const handleChange = (element, index) => {
        if (isNaN(element.value)) return false;

        const newOtp = [...otp];
        newOtp[index] = element.value;
        setOtp(newOtp);

        // Focus next input
        if (element.value !== "" && index < length - 1) {
            inputRefs.current[index + 1].focus();
        }

        if (newOtp.join("").length === length) {
            onComplete(newOtp.join(""));
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1].focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const data = e.clipboardData.getData("text").slice(0, length);
        if (!/^\d+$/.test(data)) return;

        const newOtp = [...otp];
        data.split("").forEach((char, index) => {
            newOtp[index] = char;
            if (inputRefs.current[index]) {
                inputRefs.current[index].value = char;
            }
        });
        setOtp(newOtp);

        const lastIndex = Math.min(data.length, length - 1);
        inputRefs.current[lastIndex].focus();

        if (data.length === length) {
            onComplete(data);
        }
    };

    return (
        <div className="flex justify-between gap-2">
            {otp.map((data, index) => (
                <input
                    key={index}
                    type="text"
                    maxLength="1"
                    ref={(el) => (inputRefs.current[index] = el)}
                    value={data}
                    onChange={(e) => handleChange(e.target, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    onPaste={handlePaste}
                    className="w-12 h-14 text-center text-xl font-bold border-2 rounded-xl focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-all dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                />
            ))}
        </div>
    );
};

export default OTPInput;
