import type { ComponentProps } from 'react';
import { mergeClassNames } from '@/lib/utils';
import { Spinner } from '@/components/ui/spinner';

type LoadingStateProps = ComponentProps<'div'> & {
    label?: string;
};

function LoadingState({ className, label = 'Laden…', ...props }: LoadingStateProps) {
    return (
        <div
            data-slot='loading-state'
            role='status'
            aria-live='polite'
            aria-busy='true'
            className={mergeClassNames('inline-flex items-center gap-2 text-sm text-muted-foreground', className)}
            {...props}
        >
            <Spinner className='size-5' aria-hidden='true' />
            <span>{label}</span>
        </div>
    );
}

export { LoadingState };
