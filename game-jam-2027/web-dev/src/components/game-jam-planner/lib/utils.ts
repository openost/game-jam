import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Combines and de-duplicates Tailwind/CSS class names. */
export function mergeClassNames(...classNames: ClassValue[]) {
    return twMerge(clsx(classNames));
}
