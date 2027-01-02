import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { mergeClassNames } from '../lib/utils';
import { Slot } from 'radix-ui';

const buttonVariants = cva('font-pixel mx-1 relative hover:top-[5px] hover:left-[6px]', {
    variants: {
        variant: {
            default: 'bg-primary text-dark! shadow-xs focus:bg-primary/80 hover:shadow-xs-hover',
            secondary: 'bg-secondary text-dark shadow-secondary-xs focus:bg-secondary/80 hover:shadow-secondary-xs-hover',
            // noShadow: 'bg-primary text-primary-foreground hover:bg-primary/80',
            // can be added later:
            // outline: 'border-border bg-background hover:bg-muted hover:text-foreground',
            // ghost: 'hover:bg-muted hover:text-foreground',
            // destructive:
            //     'bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20',
        },
        size: {
            default: 'h-8.5 px-3',
            sm: 'h-8 px-2.5 text-button',
            icon: 'size-8',
        },
    },
    defaultVariants: {
        variant: 'default',
        size: 'default',
    },
});

function Button({
    className,
    variant = 'default',
    size = 'default',
    asChild = false,
    ...props
}: React.ComponentProps<'button'> &
    VariantProps<typeof buttonVariants> & {
        asChild?: boolean;
    }) {
    const Comp = asChild ? Slot.Root : 'button';

    return (
        <Comp
            data-slot='button'
            data-variant={variant}
            data-size={size}
            className={mergeClassNames(buttonVariants({ variant, size, className }))}
            {...props}
        />
    );
}

export { Button, buttonVariants };
