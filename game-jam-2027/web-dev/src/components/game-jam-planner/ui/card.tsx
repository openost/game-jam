import * as React from 'react';
import { mergeClassNames } from '@/lib/utils';

function Card({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot='card'
            className={mergeClassNames(
                'flex flex-col gap-4 overflow-hidden bg-card py-5 text-sm text-card-foreground ring-1 ring-foreground/10 has-data-[slot=card-footer]:pb-0',
                className
            )}
            {...props}
        />
    );
}

function CardHeader({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot='card-header'
            className={mergeClassNames('grid auto-rows-min items-start gap-1 px-4', className)}
            {...props}
        />
    );
}

function CardTitle({ className, ...props }: React.ComponentProps<'div'>) {
    return <h2 data-slot='card-title' className={mergeClassNames('font-heading text-base font-medium', className)} {...props} />;
}

function CardDescription({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div data-slot='card-description' className={mergeClassNames('text-sm text-muted-foreground', className)} {...props} />
    );
}

function CardContent({ className, ...props }: React.ComponentProps<'div'>) {
    return <div data-slot='card-content' className={mergeClassNames('px-4', className)} {...props} />;
}

function CardFooter({ className, ...props }: React.ComponentProps<'div'>) {
    return <div data-slot='card-footer' className={mergeClassNames('flex items-center px-4 py-3', className)} {...props} />;
}

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };
