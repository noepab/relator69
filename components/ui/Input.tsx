import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
}

const Input: React.FC<InputProps> = ({ label, error, id, ...props }) => {
    const inputId = id || `input-${props.name}`;
    
    return (
        <div>
            <label htmlFor={inputId} className="block text-sm font-bold mb-1">{label}</label>
            <input
                id={inputId}
                className={`w-full p-2 bg-white border-2 ${error ? 'border-red-500' : 'border-theme-text-dark'} text-theme-text-dark`}
                {...props}
            />
            {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
        </div>
    );
};

export default Input;