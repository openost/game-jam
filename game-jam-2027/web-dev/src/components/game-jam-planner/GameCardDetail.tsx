import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ReactNode } from 'react';
import { GameIdea } from '@/types/gameJam';
import { useUser } from '@/context/userContext';
import { Badge } from '@/components/ui/badge';

interface GameViewDetailProps {
    game: GameIdea;
    onParticipate?: (gameId: string) => void;
    children?: ReactNode;
}

export default function GameCardDetail({ game, onParticipate, children }: GameViewDetailProps) {
    const { user } = useUser();

    return (
        <>
            <Card key={game.id} className='relative w-full shadow-xs p-8'>
                <div className='absolute top-4 right-4 flex items-center gap-3'>
                    <p>Teilnehmer</p>
                    <Badge className='inline-block'>{`${game.participantUsers.length} / ${game.maxParticipants}`}</Badge>
                </div>
                <CardContent className='flex flex-col gap-3'>
                    <div className='mb-4'>
                        <h3>Informationen</h3>
                        <p>Programmiersprache: {game.category.name}</p>
                        <p>Themen: {game.topics.map(t => t.name).join(', ')}</p>
                    </div>
                    <div>
                        <h3>Beschreibung</h3>
                        {game.description}
                        {children}
                    </div>

                    <span className='w-full h-1 bg-orange-flat my-3'></span>

                    <div className='flex flex-col sm:flex-row justify-between sm:items-center gap-4'>
                        {game.participantUsers.some(u => u.id === user?.id) ? (
                            <Button variant='secondary' size='sm' onClick={() => onParticipate?.(game.id)}>
                                Abmelden
                            </Button>
                        ) : (
                            game.participantUsers.length + 1 <= game.maxParticipants && (
                                <Button size='sm' onClick={() => onParticipate?.(game.id)}>
                                    Anmelden
                                </Button>
                            )
                        )}

                        {game.participantUsers.length > 0 && (
                            <p>
                                Teilnehmer ({`Max: ${game.maxParticipants}`}):{' '}
                                <span className='font-bold'>{game.participantUsers.map(p => p.username).join(', ')}</span>
                            </p>
                        )}
                    </div>
                </CardContent>
            </Card>
        </>
    );
}
