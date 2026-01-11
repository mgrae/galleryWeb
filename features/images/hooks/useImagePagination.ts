import { useState } from 'react';
import { useImages } from './useImages';

export const useImagePagination = () => {
    const query = useImages();
    const [hasResumed, setHasResumed] = useState(false);

    const fetchedPageCount = query.data?.pages.length || 0;
    const isPaused = fetchedPageCount >= 5 && !hasResumed;

    const resume = () => {
        setHasResumed(true);
        query.fetchNextPage();
    };

    return {
        ...query,
        isPaused,
        resume,
    };
};