import { FormHTMLAttributes, ReactNode } from 'react';

interface FormProps extends Omit<FormHTMLAttributes<HTMLFormElement>, 'onSubmit'> {
    onSubmit: (data: FormData, event: React.FormEvent<HTMLFormElement>) => void | Promise<void>;
    disabled?: boolean;
    children: ReactNode;
}

export function Form({ onSubmit, disabled = false, children, className = '', ...rest }: FormProps) {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (disabled) {
            return;
        }

        const formData = new FormData(e.currentTarget);
        onSubmit(formData, e);
    };

    return (
        <form onSubmit={handleSubmit} noValidate className={`content-box ${className}`} {...rest}>
            {children}
        </form>
    );
}
