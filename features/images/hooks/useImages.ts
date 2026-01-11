import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchImages } from '../api/images';

export const useImages = () => {
    return useInfiniteQuery({
        queryKey: ['images'],
        queryFn: fetchImages,
        initialPageParam: 1,
        getNextPageParam: (lastPage, allPages) => {
            // Logic to determine the next page number.
            // If the API returns empty array, stop fetching.
            return lastPage.length > 0 ? allPages.length + 1 : undefined;
        },
    });
};