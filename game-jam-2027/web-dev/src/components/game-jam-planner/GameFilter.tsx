import { Dispatch, SetStateAction, useState } from 'react';
import type { Category, Topic } from '@/types/gameJam';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { mergeClassNames } from '@/lib/utils';
import { isActive } from '@/services/helpers';

/** Sentinel for "no filter" - the backend ids start at 1, so 0 is never a real id. */
export const ALL_FILTER_VALUE = '0';

const FILTER_PANEL_ID = 'game-filter-panel';

export default function GameFilter({
    category,
    topic,
    setCategory,
    setTopic,
    categories,
    topics,
}: {
    category: string;
    topic: string;
    setCategory: Dispatch<SetStateAction<string>>;
    setTopic: Dispatch<SetStateAction<string>>;
    categories: Category[];
    topics: Topic[];
}) {
    const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

    const activeFilterCount = [category, topic].filter(isActive).length;

    return (
        <div className='bg-white p-4 mb-8 lg:mb-12'>
            <div className='sm:hidden'>
                <Button
                    size='sm'
                    aria-expanded={mobileFilterOpen}
                    aria-controls={FILTER_PANEL_ID}
                    onClick={() => setMobileFilterOpen(open => !open)}
                >
                    {activeFilterCount > 0 ? `Filter (${activeFilterCount})` : 'Filter'}
                </Button>
            </div>
            <div
                id={FILTER_PANEL_ID}
                className={mergeClassNames('grid-cols-12 gap-6 mt-8 sm:mt-0 sm:grid', mobileFilterOpen ? 'grid' : 'hidden')}
            >
                <div className='col-span-12 sm:col-span-5'>
                    <label htmlFor='game-filter-category' className='font-pixel mb-2'>
                        Kategorie
                    </label>
                    <Select value={category} onValueChange={setCategory}>
                        <SelectTrigger id='game-filter-category' className='w-full bg-orange-medium'>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value={ALL_FILTER_VALUE}>Alle Kategorien</SelectItem>
                            {categories.map(entry => (
                                <SelectItem key={entry.id} value={entry.id}>
                                    {entry.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className='col-span-12 sm:col-span-5'>
                    <label htmlFor='game-filter-topic' className='font-pixel mb-2'>
                        Themen
                    </label>
                    <Select value={topic} onValueChange={setTopic}>
                        <SelectTrigger id='game-filter-topic' className='w-full bg-orange-medium'>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value={ALL_FILTER_VALUE}>Alle Themen</SelectItem>
                            {topics.map(entry => (
                                <SelectItem key={entry.id} value={entry.id}>
                                    {entry.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>
        </div>
    );
}
