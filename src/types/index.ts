// تایپ های اصلی بازی
export interface Game {
    id: number;
    name: string;
    slug: string;
    description_raw?: string;
    description?: string;
    background_image: string;
    background_image_additional?: string;
    rating: number;
    rating_top: number;
    ratings_count: number;
    metacritic: number;
    released: string;
    updated: string;
    playtime: number;
    website?: string;
    reddit_url?: string;

    genres: Genre[];
    platforms: PlatformInfo[];
    developers: Developer[];
    publishers: Publisher[];
    tags: Tag[];
    esrb_rating?: EsrbRating;

    // آمار
    added: number;
    achievements_count?: number;
    suggestions_count?: number;

    // گالری
    short_screenshots?: Screenshot[];
}

export interface Genre {
    id: number;
    name: string;
    slug: string;
    games_count: number;
    image_background: string;
}

export interface Platform {
    id: number;
    name: string;
    slug: string;
}

export interface PlatformInfo {
    platform: Platform;
    released_at?: string;
    requirements?: {
        minimum?: string;
        recommended?: string;
    };
}

export interface Developer {
    id: number;
    name: string;
    slug: string;
    games_count: number;
    image_background: string;
}

export interface Publisher {
    id: number;
    name: string;
    slug: string;
    games_count: number;
    image_background: string;
}

export interface Tag {
    id: number;
    name: string;
    slug: string;
    language: string;
    games_count: number;
    image_background?: string;
}

export interface EsrbRating {
    id: number;
    name: string;
    slug: string;
}

export interface Screenshot {
    id: number;
    name: string;
    width: number;
    height: number;
    image: string;
}

export interface GamesResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: Game[];
    user_platforms?: boolean;
}

export interface GamesQueryParams {
    page?: number;
    page_size?: number;
    search?: string;
    ordering?: string;
    platforms?: string;
    genres?: string;
    dates?: string;
    metacritic?: string;
    tags?: string;
    developers?: string;
    publishers?: string;
}

export interface GamesState {
    searchQuery: string;
    currentPage: number;
    selectedGenres: number[];
    selectedPlatforms: number[];
    selectedTags: number[];
    selectedDevelopers: number[];
    selectedPublishers: number[];
    dateRange: {
        start: string | null;
        end: string | null;
    };
    metacriticRange: [number, number];
    ordering: string;
    viewMode: 'grid' | 'list';
}