import { ReactNode } from 'react';
import { mergeClassNames } from '@/lib/utils';

export default function ContentBox({ className, children }: { className?: string; children: ReactNode }) {
    return <div className={mergeClassNames('bg-white p-4 shadow mb-8 lg:mb-12', className)}>{children}</div>;
}
