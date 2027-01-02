import { ReactNode } from 'react';
import ArrowIcon from '/arrow.svg';
import { mergeClassNames } from '@/lib/utils';
import { Link } from 'react-router';

export default function LinkArrow({
    children,
    href,
    newTab,
    className,
}: {
    children: ReactNode;
    href: string;
    newTab?: boolean;
    className?: string;
}) {
    return (
        <>
            <Link
                to={href}
                target={newTab ? '_blank' : ''}
                rel={newTab ? 'noopener noreferrer' : ''}
                className={mergeClassNames('flex gap-2 hover:opacity-70', className)}
            >
                <img src={ArrowIcon} alt='Pfeil' className='' />{' '}
                <span className='font-pixel mt-1 text-muted-foreground hover:text-foreground'>{children}</span>
            </Link>
        </>
    );
}
