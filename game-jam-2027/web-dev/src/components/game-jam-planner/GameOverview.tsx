import { useEffect, useState, type ReactNode } from 'react';
import GameFilter, { ALL_FILTER_VALUE } from '@/components/GameFilter';
import GameList from '@/components/GameList';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { LoadingState } from '@/components/ui/loading-state';
import { getCategories, getTopics } from '@/services';
import type { Category, GameIdea, Topic } from '@/types/gameJam';
import { getFilteredVisibleGames } from '@/components/GameOverviewFilteredGames';

export default function GameOverview({
    title,
    loadGames,
    errorMessage,
    emptyState,
}: {
    title: string;
    loadGames: () => Promise<GameIdea[]>;
    errorMessage: string;
    emptyState?: ReactNode;
}) {
    const [categories, setCategories] = useState<Category[]>([]);
    const [topics, setTopics] = useState<Topic[]>([]);
    const [games, setGames] = useState<GameIdea[] | null>(null);
    const [failed, setFailed] = useState(false);

    const [category, setCategory] = useState(ALL_FILTER_VALUE);
    const [topic, setTopic] = useState(ALL_FILTER_VALUE);

    useEffect(() => {
        Promise.all([getCategories(), getTopics(), loadGames()])
            .then(([loadedCategories, loadedTopics, loadedGames]) => {
                setCategories(loadedCategories);
                setTopics(loadedTopics);
                setGames(loadedGames);
            })
            .catch(() => setFailed(true));
    }, [loadGames]);

    const visibleGames = getFilteredVisibleGames(games ?? [], category, topic);

    const isLoading = !failed && games === null;
    const hasNoGames = !failed && games !== null && games.length === 0;
    const hasNoMatches = !failed && games !== null && games.length > 0 && visibleGames.length === 0;

    return (
        <>
            <h1>{title}</h1>

            <GameFilter
                category={category}
                setCategory={setCategory}
                topic={topic}
                setTopic={setTopic}
                categories={categories}
                topics={topics}
            />

            {failed && (
                <Alert variant='destructive' className='mt-4'>
                    <AlertDescription>{errorMessage}</AlertDescription>
                </Alert>
            )}

            {isLoading && <LoadingState />}

            <div aria-live='assertive'>
                {hasNoGames &&
                    (emptyState ?? (
                        <p className='text-sm text-muted-foreground'>
                            <span role='alert'>Es gibt noch keine Game Ideen.</span>
                        </p>
                    ))}

                {hasNoMatches && (
                    <p className='text-sm text-muted-foreground'>
                        <span role='alert'>Zu diesem Filter gibt es keine Game Ideen.</span>
                    </p>
                )}
            </div>

            {visibleGames.length > 0 && <GameList games={visibleGames} />}
        </>
    );
}
