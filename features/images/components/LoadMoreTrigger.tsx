import { useEffect } from 'react';
import useIntersectionObserver from '@/hooks/useIntersectionObserver';

interface LoadMoreTriggerProps {
    isPaused: boolean;
    hasNextPage: boolean;
    onLoadMore: () => void;
    onResume: () => void;
}

export const LoadMoreTrigger = ({
                                    isPaused,
                                    hasNextPage,
                                    onLoadMore,
                                    onResume
                                }: LoadMoreTriggerProps) => {
    const [ref, isIntersecting] = useIntersectionObserver();

    useEffect(() => {
        if (isIntersecting && !isPaused && hasNextPage) {
            onLoadMore();
        }
    }, [isIntersecting, isPaused, hasNextPage, onLoadMore]);

    if (!hasNextPage) return <div className="text-center text-gray-500 mt-4">No more images.</div>;

    if (isPaused) {
        return (
            <div className="mt-8 flex justify-center">
                <button
                    onClick={onResume}
                    className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-full shadow-lg hover:bg-blue-700 transition-colors"
                >
                    Show More Results
                </button>
            </div>
        );
    }

    return <div ref={ref} className="h-4 w-full" />;
};