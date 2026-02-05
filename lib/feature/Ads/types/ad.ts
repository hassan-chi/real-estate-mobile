/**
 * Ad types for real estate app advertisements
 */

export type AdPosition = 'home' | 'search' | 'details';

export interface Ad {
    id: number;
    title: string;
    image: string;
    position: AdPosition;
    link: string;
    start_date: string;
    end_date: string;
}
