import { Link } from 'react-router';
import Logo from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { useUser } from '@/context/userContext';
import { RouteUrls } from '@/routeUrls';
import { Menu } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
    const { user, logout } = useUser();
    const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

    return (
        <header className='bg-white p-2 w-full flex place-content-between items-center' role='navigation'>
            <Link to={RouteUrls.HOME}>
                <Logo type='dark' />
            </Link>

            {user && (
                <>
                    <div className='hidden sm:flex items-center gap-3'>
                        <span className='text-sm'>{user.name}</span>
                        <Button asChild>
                            <Link to={RouteUrls.MY_GAMES}>Meine Games</Link>
                        </Button>
                        <Button onClick={logout}>Abmelden</Button>
                    </div>
                    <div className='sm:hidden flex items-center gap-3'>
                        <span className='text-sm'>{user.name}</span>
                        <Menu
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className={`cursor-pointer transition-all ${mobileMenuOpen ? 'rotate-90 ' : 'rotate-0'}`}
                        />
                    </div>
                </>
            )}

            {mobileMenuOpen && user && (
                <div className='border-t-4 border-t-accent absolute top-18.25 bottom-0 left-0 right-0 overflow-y-hidden z-999 bg-white py-8 px-4'>
                    <div className='flex flex-col gap-8'>
                        <Button>
                            <Link to={RouteUrls.MY_GAMES} onClick={() => setMobileMenuOpen(false)}>
                                Meine Games
                            </Link>
                        </Button>
                        <Button onClick={logout}>Abmelden</Button>
                    </div>
                </div>
            )}
        </header>
    );
}
