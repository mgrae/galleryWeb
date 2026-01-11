import { useState, useEffect } from 'react';

const useIntersectionObserver = (options?: IntersectionObserverInit) => {
    const [ref, setRef] = useState<Element | null>(null);
    const [isIntersecting, setIntersecting] = useState(false);

    useEffect(() => {
        if (!ref) return;

        const observer = new IntersectionObserver(
            ([entry]) => setIntersecting(entry.isIntersecting),
            options
        );

        observer.observe(ref);

        return () => observer.disconnect();
    }, [ref, options]);

    return [setRef, isIntersecting] as const;
};

export default useIntersectionObserver;