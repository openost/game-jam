import { mergeClassNames } from '@/lib/utils';

interface LoadingProps {
    size?: 'sm' | 'md' | 'lg';
    className?: string;
    label?: string;
}

const sizeClass = {
    sm: 'size-4 border-2',
    md: 'size-8 border-[3px]',
    lg: 'size-12 border-4',
    btnSm: 'size-4 border-2',
    btnMd: 'size-6 border-[3px]',
    btnLg: 'size-7 border-4',
};

export const Loading = ({ size = 'md', className = '', label }: LoadingProps) => {
    return (
        <div className={mergeClassNames('flex flex-col items-center justify-center gap-2', className)} role='status'>
            {/* currentColor keeps the spinner readable on every button variant and on the page itself. */}
            <div className={mergeClassNames('animate-spin rounded-full border-current/30 border-t-current', sizeClass[size])} />
            {label && <span className='text-sm text-muted-foreground'>{label}</span>}
            <span className='sr-only'>Laden…</span>
        </div>
    );
};
