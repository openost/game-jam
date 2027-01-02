import type { ComponentProps } from 'react';
import { mergeClassNames } from '@/lib/utils';
import { Loader2Icon } from 'lucide-react';

function Spinner({ className, ...props }: ComponentProps<'svg'>) {
    return (
        <Loader2Icon
            data-slot='spinner'
            aria-hidden='true'
            className={mergeClassNames('size-4 animate-spin', className)}
            {...props}
        />
    );
}

export { Spinner };
