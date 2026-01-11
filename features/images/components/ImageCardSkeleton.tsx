export const ImageCardSkeleton = () => (
    <div className="rounded-lg shadow-md bg-white overflow-hidden">
        <div className="relative w-full aspect-[16/10] bg-gray-200">
            <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-pulse" />
        </div>
    </div>
);
