'use client';

import React, {useCallback, useMemo} from 'react';
import { useImagePagination } from '@/features/images/hooks/useImagePagination';
import { ImageCard } from '@/features/images/components/ImageCard';
import { ImageCardSkeleton } from '@/features/images/components/ImageCardSkeleton';
import { LoadMoreTrigger } from '@/features/images/components/LoadMoreTrigger';
import { AdUnit } from "@/components/Adunit";
export const ImageList = () => {
    const {
        data,
        status,
        error,
        isFetchingNextPage,
        hasNextPage,
        fetchNextPage,
        isPaused,
        resume
    } = useImagePagination();

    const allImages = useMemo(() => {
        return data?.pages.flat() || [];
    }, [data]);

    const shouldShowAd = useCallback(
        (index: number) => (index + 1) % 18 === 0,
        []
    );

    if (status === 'error' && error) {
        return <div className="text-red-500 text-center py-10">Error: {error.message}</div>;
    }

    if (status === 'pending') {
        return <div className="text-grey text-center py-10">App loading...</div>;
    }

    return (
        <div className="container mx-auto p-4">
            <div className="grid grid-cols-3 lg:grid-cols-6 gap-6">
                {status === 'success' && allImages.map((image, index) => (
                    <React.Fragment key={image.id}>
                        <ImageCard image={image} />
                        {shouldShowAd(index) && (
                            <div className="col-span-3 lg:col-span-6 py-8 flex justify-center w-full">
                                <AdUnit slotId="1234567890" />
                            </div>
                        )}
                    </React.Fragment>
                ))}

                {isFetchingNextPage && Array.from({ length: 10 }).map((_, i) => (
                    <ImageCardSkeleton key={`loading-${i}`} />
                ))}
            </div>

            {status === 'success' && (
                <LoadMoreTrigger
                    isPaused={isPaused}
                    hasNextPage={hasNextPage}
                    onLoadMore={fetchNextPage}
                    onResume={resume}
                />
            )}
        </div>
    );
};