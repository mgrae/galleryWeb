import { FetchResponse } from '@/features/images/types';
const API_URL = '/api/proxy/cats';

export const fetchImages = async ({ pageParam = 1 }): Promise<FetchResponse> => {
    const response = await fetch(`${API_URL}?page=${pageParam}`);

    if (!response.ok) {
        throw new Error('Network response was not ok');
    }

    return response.json();
};