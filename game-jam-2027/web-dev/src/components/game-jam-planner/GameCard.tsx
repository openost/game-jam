import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mergeClassNames } from '@/lib/utils';
import type { GameIdea } from '@/types/gameJam';
import { Badge } from '@/components/ui/badge';

export default function GameCard({ game, className, onClick }: { game: GameIdea; className?: string; onClick?: () => void }) {
    return (
        <Card key={game.id} className={mergeClassNames('relative max-w-md shadow-secondary-xs cursor-pointer', className)}>
            <a href='#' onClick={onClick} type='button'>
                <CardHeader>
                    <div className='flex flex-wrap w-full'>
                        <CardTitle>{game.title}</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className='flex flex-col gap-3'>
                    <p>{game.category.name}</p>
                    <p>{game.topics.map(topic => topic.name).join(', ')}</p>
                </CardContent>
            </a>
            <Badge className='absolute bottom-2.5 right-2.5'>{`${game.participantUsers.length} / ${game.maxParticipants}`}</Badge>
        </Card>
    );
}
