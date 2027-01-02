import { XIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

type ToasterType = 'warning' | 'success' | 'error';
type ToasterPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'top-center';

const typeClasses: Record<ToasterType, string> = {
    warning: 'bg-warning',
    success: 'bg-success',
    error: 'bg-error',
};

const positionClasses: Record<ToasterPosition, string> = {
    'top-left': 'top-2 left-4',
    'top-right': 'top-2 right-4',
    'bottom-left': 'bottom-2 left-4',
    'bottom-right': 'bottom-2 right-4',
    'top-center': 'top-1/5 left-1/2 -translate-x-1/2',
};

type ToasterProps = {
    message: string;
    type?: ToasterType;
    position?: ToasterPosition;
    delay?: number;
};

export default function Toaster({ message, type = 'warning', position = 'bottom-right', delay = 3000 }: ToasterProps) {
    const [dismissedText, setDismissedText] = useState<string | null>(null);

    useEffect(() => {
        if (message === '') {
            return;
        }

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setDismissedText(null);

        const timeout = setTimeout(() => setDismissedText(message), delay);

        return () => clearTimeout(timeout);
    }, [message, delay]);

    function closePopup() {
        setDismissedText(message);
    }

    if (message === '' || message === dismissedText) {
        return null;
    }

    return (
        <>
            <div
                className={`z-50 fixed ${positionClasses[position]} ${typeClasses[type]} p-4 shadow-xs text-white cursor-pointer`}
                onClick={closePopup}
                role='status'
                aria-label={message}
            >
                <XIcon className='absolute -top-2 -right-2 bg-purple'></XIcon>
                {message}
            </div>
        </>
    );
}
