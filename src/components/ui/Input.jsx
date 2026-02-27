import React from 'react';
import './Input.css';

/**
 * Input Component
 * A styled input with label and error states
 */
const Input = ({
    label,
    type = 'text',
    placeholder,
    value,
    onChange,
    error,
    helperText,
    disabled = false,
    required = false,
    icon,
    className = '',
    ...props
}) => {
    const inputId = props.id || `input-${label?.toLowerCase().replace(/\s+/g, '-') || Math.random()}`;

    return (
        <div className={`input-wrapper ${className} ${error ? 'input-error' : ''}`}>
            {label && (
                <label htmlFor={inputId} className="input-label">
                    {label}
                    {required && <span className="input-required">*</span>}
                </label>
            )}
            <div className="input-container">
                {icon && <span className="input-icon">{icon}</span>}
                <input
                    id={inputId}
                    type={type}
                    className={`input ${icon ? 'input-with-icon' : ''}`}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    disabled={disabled}
                    required={required}
                    {...props}
                />
            </div>
            {(error || helperText) && (
                <span className={`input-helper ${error ? 'input-helper-error' : ''}`}>
                    {error || helperText}
                </span>
            )}
        </div>
    );
};

/**
 * Textarea Component
 */
export const Textarea = ({
    label,
    placeholder,
    value,
    onChange,
    error,
    rows = 4,
    className = '',
    ...props
}) => {
    const textareaId = props.id || `textarea-${label?.toLowerCase().replace(/\s+/g, '-') || Math.random()}`;

    return (
        <div className={`input-wrapper ${className} ${error ? 'input-error' : ''}`}>
            {label && (
                <label htmlFor={textareaId} className="input-label">
                    {label}
                </label>
            )}
            <textarea
                id={textareaId}
                className="input textarea"
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                rows={rows}
                {...props}
            />
            {error && <span className="input-helper input-helper-error">{error}</span>}
        </div>
    );
};

export default Input;
