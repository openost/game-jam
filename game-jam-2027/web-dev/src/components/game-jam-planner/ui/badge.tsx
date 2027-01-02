import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { mergeClassNames } from '@/lib/utils';

const badgeVariants = cva(
    'px-2 w-fit rounded-4xl font-pixel text-xs leading-default', // without pixel font: text-base-xs py-1
    {
        variants: {
            variant: {
                default: 'bg-primary text-primary-foreground',
                secondary: 'bg-secondary text-secondary-foreground',
                tertiary: 'bg-tertiary text-dark',
                destructive: 'bg-destructive/10 text-destructive',
            },
        },
        defaultVariants: {
            variant: 'default',
        },
    }
);

function Badge({ className, variant = 'default', ...props }: React.ComponentProps<'span'> & VariantProps<typeof badgeVariants>) {
    return (
        <span
            data-slot='badge'
            data-variant={variant}
            className={mergeClassNames(badgeVariants({ variant }), className)}
            {...props}
        />
    );
}

export { Badge, badgeVariants };
