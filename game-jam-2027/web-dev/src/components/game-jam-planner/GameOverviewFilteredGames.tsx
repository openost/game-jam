import { isActive } from '@/services/helpers';
import { GameIdea } from '@/types/gameJam';

export function getFilteredVisibleGames(games: GameIdea[], category: string, topic: string): GameIdea[] {
    return games.filter(
        game =>
            (!isActive(category) || game.category.id === category) &&
            (!isActive(topic) || game.topics.some(entry => entry.id === topic))
    );
}
