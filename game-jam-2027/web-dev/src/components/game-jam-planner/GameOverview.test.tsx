import { describe, expect, test } from 'vitest';
import { ALL_FILTER_VALUE } from '@/components/GameFilter';
import type { GameIdea } from '@/types/gameJam';
import { getFilteredVisibleGames } from '@/components/GameOverviewFilteredGames';

const fixtureGame: GameIdea = {
    id: '1',
    title: 'Multiplayer Game',
    description: 'Ein gemeinsames Spiel',
    category: {
        id: '1',
        name: 'Action',
    },
    topics: [
        {
            id: '1',
            name: 'Multiplayer',
        },
    ],
    participantUsers: [],
    maxParticipants: 4,
};

describe('filterGameIdeas', () => {
    test('returns games with the selected category', () => {
        const result = getFilteredVisibleGames([fixtureGame], '1', ALL_FILTER_VALUE);

        expect(result).toEqual([fixtureGame]);
    });

    test('returns no games if the category does not match', () => {
        const result = getFilteredVisibleGames([fixtureGame], '999', ALL_FILTER_VALUE);

        expect(result).toEqual([]);
    });
});
