import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Game, GamesQueryParams, GamesResponse, Genre, Platform, Screenshot, Tag } from "../../types";

const API_KEY = '05c3ad852f8243beb92cbe14606ebbc4';
const BASE_URL = 'https://api.rawg.io/api';
export const gamesApi = createApi({
    reducerPath: 'gamesApi',
    baseQuery: fetchBaseQuery({
        baseUrl: BASE_URL,
    }),
    tagTypes: ['Games', 'Game', 'Genres', 'Platforms'],
    endpoints: (builder) => ({
        // دریافت لیست بازی ها با فیلترهای پیشرفته
        getGames: builder.query<GamesResponse, GamesQueryParams>({
            query: (params) => ({
                url: '/games',
                params: {
                    Key: API_KEY,
                    page: params.page || 1,
                    page_size: params.page_size || 20,
                    search: params.search,
                    ordering: params.ordering || '-rating',
                    platforms: params.platforms,
                    genres: params.genres,
                    tags: params.tags,
                    developers: params.developers,
                    publishers: params.publishers,
                    dates: params.dates,
                    metacritic: params.metacritic,
                },
            }),
            providesTags: (result) => 
                result
            ? [
                ...result.results.map(({id}) => ({type: 'Games' as const, id})),
                {type: 'Games', id: 'LIST'},
            ]
            : [{type: 'Games', id: 'LIST'}],
        }),

        // دریافت جزئیات کامل بازی
        getGameDetails: builder.query<Game, number>({
            query: (id) => ({
                url: `games/${id}/game-series`,
                params: {
                    key: API_KEY,
                },
            }),
            providesTags: (result, error, id) => [{type: 'Game', id}],
        }),

        // دریافت بازی های مشابه
        getSimilarGames: builder.query<GamesResponse, {id: number; page?: number}>({
            query: ({id, page = 1}) => ({
                url: `/games/${id}/game-series`,
                params: {
                    key: API_KEY,
                    page,
                    page_size: 6,
                },
            }),
        }),

        // دریافت اسکرین شات های بازی
        getGameScreenshots: builder.query<{ results: Screenshot[]}, number>({
            query: (id) => ({
                url: `/games/${id}/screenshots`,
                params: {key: API_KEY},
            }),
        }),

        // دریافت ویدیوهای بازی
        getGameTrailers: builder.query<any, number>({
            query: (id) => ({
                url: `/games/${id}/movies`,
                params: {key: API_KEY},
            }),
        }),

        // دریافت ژانرها برای فیلتر
        getGenres: builder.query<{results: Genre[]}, void>({
            query: () => ({
                url: '/genres',
                params: {key: API_KEY},
            }),
            providesTags: ['Genres'],
        }),

        // دریافت پلتفرم ها برای فیلتر
        getPlatforms: builder.query<{ results: Platform[]}, void>({
            query: () => ({
                url: '/platforms',
                params: {key: API_KEY},
            }),
            providesTags: ['Platforms'],
        }),

        // دریافت تگ ها برای فیلتر
        getTags: builder.query<{results: Tag[]}, void>({
            query: () => ({
                url: '/tags',
                params: {key: API_KEY},
            }),
        }),
    }),
});

export const {
    useGetGamesQuery,
    useGetGameDetailsQuery,
    useGetSimilarGamesQuery,
    useGetGameScreenshotsQuery,
    useGetGameTrailersQuery,
    useGetGenresQuery,
    useGetPlatformsQuery,
    useGetTagsQuery,
    useLazyGetGamesQuery,
} = gamesApi;