import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Form } from '@/components/forms/Form';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useUser } from '@/context/userContext';
import { getUsers } from '@/services';
import { RouteUrls } from '@/routeUrls';
import type { User } from '@/types/gameJam';

export default function LoginForm() {
    const { login } = useUser();
    const navigate = useNavigate();

    const [users, setUsers] = useState<User[]>([]);
    const [selectedUserId, setSelectedUserId] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [pending, setPending] = useState(false);

    useEffect(() => {
        getUsers()
            .then(setUsers)
            .catch(() => setError('Die User konnten nicht geladen werden.'));
    }, []);

    function selectUser(userId: string) {
        setSelectedUserId(userId);
        setError(null);
    }

    async function handleSubmit() {
        if (!selectedUserId) {
            setError('Bitte wähle einen User aus.');
            return;
        }

        setPending(true);
        setError(null);

        try {
            await login(selectedUserId);
            navigate(RouteUrls.HOME, { replace: true });
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Anmelden ist fehlgeschlagen.');
            setPending(false);
        }
    }

    return (
        <Form onSubmit={handleSubmit} disabled={pending} className='flex flex-col'>
            <label htmlFor='login-user-select'>User</label>
            <Select value={selectedUserId} onValueChange={selectUser}>
                <SelectTrigger id='login-user-select' className='mb-4 w-full' aria-label='User'>
                    <SelectValue placeholder='User wählen' />
                </SelectTrigger>
                <SelectContent>
                    {users.map(user => (
                        <SelectItem key={user.id} value={user.id}>
                            {user.name} ({user.username})
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>

            {error && (
                <Alert variant='destructive' className='mb-4'>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}

            <Button type='submit'>Anmelden</Button>
            <p className='mt-4'>Du erhältst deinen Account an der Game Jam.</p>
        </Form>
    );
}
