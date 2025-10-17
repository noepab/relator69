import React, { useState, useEffect } from 'react';
import { useEditMode } from '../context/EditContext';

interface EditableTextProps {
    value: string;
    onSave: (value: string) => void;
    as?: React.ElementType;
    className?: string;
}

const EditableText: React.FC<EditableTextProps> = ({ value, onSave, as: Component = 'span', className }) => {
    const { isEditing } = useEditMode();
    const [localValue, setLocalValue] = useState(value);

    useEffect(() => {
        setLocalValue(value);
    }, [value]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setLocalValue(e.target.value);
    };

    const handleBlur = () => {
        if (value !== localValue) {
            onSave(localValue);
        }
    };
    
    if (isEditing) {
        const isTextArea = (value && value.length > 80) || Component === 'p';
        const InputComponent = isTextArea ? 'textarea' : 'input';

        return (
            <InputComponent
                value={localValue}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`bg-white/90 border-2 border-dashed border-theme-accent rounded p-1 w-full text-black ${className}`}
                style={{ fontFamily: 'inherit', fontSize: 'inherit', fontWeight: 'inherit', color: 'black', lineHeight: 'inherit' }}
                rows={isTextArea ? 3 : undefined}
            />
        );
    }

    return <Component className={className}>{value}</Component>;
};

export default EditableText;
