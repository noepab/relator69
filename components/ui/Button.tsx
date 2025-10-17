import React from 'react';
import { useEditMode } from '../../context/EditContext';

// This component can render as a button or an anchor tag based on the presence of `href`.
// The types are structured as a discriminated union to ensure type safety for props.
type BaseProps = {
    variant?: 'primary' | 'secondary' | 'danger' | 'default';
    children: React.ReactNode;
    className?: string;
};

type ButtonAsButton = BaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: never;
  };

type ButtonAsLink = BaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

// FIX: Changed function signature to take the full props object to allow for correct type discrimination.
const Button = (props: ButtonProps) => {
    const { variant = 'primary', children, className } = props;
    const { isEditing } = useEditMode();
    const baseClasses = 'font-bold py-2 px-6 border-2 shadow-retro disabled:opacity-50 disabled:cursor-not-allowed';
    
    const variantClasses = {
        primary: 'bg-theme-accent hover:bg-opacity-80 text-theme-text-dark border-theme-text-dark',
        secondary: 'bg-theme-secondary hover:bg-opacity-80 text-theme-text-light border-theme-text-dark',
        danger: 'bg-red-600 hover:bg-red-700 text-white border-theme-text-dark',
        default: 'bg-gray-200 hover:bg-gray-300 text-theme-text-dark border-theme-text-dark'
    };

    const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${className || ''}`;

    if (props.href) {
        // Here, `props` is correctly inferred as ButtonAsLink.
        // FIX: Destructure props inside the conditional to get correctly typed `rest` attributes.
        const { href, children: _children, className: _className, variant: _variant, ...rest } = props;
        
        // When in edit mode, render a div that looks like a button but isn't a link
        // to prevent nesting an input inside an anchor tag.
        if (isEditing) {
            return (
                <div className={`${combinedClasses} inline-block text-center`}>
                    {children}
                </div>
            );
        }

        // Render the actual link when not editing.
        return (
            <a href={href} {...rest} className={`${combinedClasses} inline-block text-center`}>
                {children}
            </a>
        );
    } else {
        // Here, `props` is correctly inferred as ButtonAsButton.
        // FIX: Destructure props inside the conditional to get correctly typed `rest` attributes.
        const { children: _children, className: _className, variant: _variant, ...rest } = props;
        return (
            <button {...rest} className={combinedClasses}>
                {children}
            </button>
        );
    }
};

export default Button;
