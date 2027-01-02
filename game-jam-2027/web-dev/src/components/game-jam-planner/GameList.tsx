import { GameIdea } from '@/types/gameJam';
import GameCard from '@/components/GameCard';
import { useNavigate } from 'react-router';
import { getViewGameUrl } from '@/routeUrls';

export default function GameList({ games }: { games: GameIdea[] }) {
    const navigate = useNavigate();

    return (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
            {games.map(game => (
                <GameCard
                    className='col-span-1 max-w-full'
                    key={game.id}
                    game={game}
                    onClick={() => navigate(getViewGameUrl(game.id))}
                />
            ))}
        </div>
    );
}
