
import React, { forwardRef } from 'react';
import { Link } from 'react-router-dom';

const CommonButton = forwardRef(({
    children,
    to,
    href,
    onClick,
    type = 'button',
    className = 'btn btn-primary',
    disabled = false,
    loading = false,
    loadingText,
    icon,
    iconPosition = 'left',
    target,
    rel,
    ...props
}, ref) => {

    const isDisabled = disabled || loading;

    const buttonClass = [
        'btn',
        className,
        isDisabled ? 'disabled' : ''
    ].filter(Boolean).join(' ');

    const handleClick = (event) => {
        if (isDisabled) {
            event.preventDefault();
            return;
        }

        onClick?.(event);
    };

    const content = (
        <>
            {loading ? (
                <>
                    <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                        aria-hidden="true"
                    />
                    {loadingText || 'Please wait...'}
                </>
            ) : (
                <>
                    {icon && iconPosition === 'left' && (
                        <i className={`${icon} me-1`} aria-hidden="true" />
                    )}

                    {children}

                    {icon && iconPosition === 'right' && (
                        <i className={`${icon} ms-1`} aria-hidden="true" />
                    )}
                </>
            )}
        </>
    );

    // Disabled navigation renders as a disabled button.
    if (isDisabled && (to || href)) {
        return (
            <button
                ref={ref}
                type="button"
                className={buttonClass}
                disabled
                aria-busy={loading || undefined}
                {...props}
            >
                {content}
            </button>
        );
    }

    // React Router navigation
    if (to) {
        return (
            <Link
                ref={ref}
                to={to}
                className={buttonClass}
                onClick={handleClick}
                aria-busy={loading || undefined}
                {...props}
            >
                {content}
            </Link>
        );
    }

    // Normal URL navigation
    if (href) {
        const safeRel = target === '_blank'
            ? [rel, 'noopener', 'noreferrer'].filter(Boolean).join(' ')
            : rel;

        return (
            <a
                ref={ref}
                href={href}
                target={target}
                rel={safeRel}
                className={buttonClass}
                onClick={handleClick}
                aria-busy={loading || undefined}
                {...props}
            >
                {content}
            </a>
        );
    }

    // Normal button / action
    return (
        <button
            ref={ref}
            type={type}
            className={buttonClass}
            onClick={handleClick}
            disabled={isDisabled}
            aria-busy={loading || undefined}
            {...props}
        >
            {content}
        </button>
    );
});

CommonButton.displayName = 'CommonButton';

export default CommonButton;