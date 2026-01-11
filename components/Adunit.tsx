'use client';
type AdUnitProps = {
    slotId: string;
    format?: 'auto' | 'fluid' | 'rectangle';
    className?: string;
};

export const AdUnit = ({ slotId, format = 'auto', className = '' }: AdUnitProps) => {
        return (
            <div
                className={`flex items-center justify-center bg-gray-200 border-2 border-dashed border-gray-400 text-gray-500 font-bold ${className}`}
                style={{
                    width: '100%',
                    height: '280px',
                    minHeight: '250px'
                }}
            >
                Test Ad (Slot: {slotId})
            </div>
        );
};