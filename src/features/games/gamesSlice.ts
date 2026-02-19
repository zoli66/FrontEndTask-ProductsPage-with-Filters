import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { GamesState } from "../../types";

const initialState: GamesState = {
    searchQuery: '',
    currentPage: 1,
    selectedGenres: [],
    selectedPlatforms: [],
    selectedTags: [],
    selectedDevelopers: [],
    selectedPublishers: [],
    dateRange: {
        start: null,
        end: null,
    },
    metacriticRange: [0, 100],
    ordering: '-rating',
    viewMode: 'grid',
};

export const gamesSlice = createSlice({
    name: 'games',
    initialState,
    reducers: {
        setSearchQuery: (state, action: PayloadAction<string>) => {
            state.searchQuery = action.payload;
            state.currentPage = 1;
        },
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.currentPage = action.payload;
        },
        toggleGenre: (state, action: PayloadAction<number>) => {
            const index = state.selectedGenres.indexOf(action.payload);
            if (index === -1) {
                state.selectedGenres.push(action.payload);
            }
            else {
                state.selectedGenres.splice(index, 1);
            }
            state.currentPage = 1;
        },
        togglePlatform: (state, action: PayloadAction<number>) => {
            const index = state.selectedPlatforms.indexOf(action.payload);
            if (index === -1) {
                state.selectedPlatforms.push(action.payload);
            }
            else {
                state.selectedPlatforms.splice(index, 1);
            }
            state.currentPage = 1;
        },
        toggleTag: (state, action:PayloadAction<number>) => {
            const index = state.selectedTags.indexOf(action.payload);
            if(index === -1) {
                state.selectedTags.push(action.payload);
            }
            else {
                state.selectedTags.splice(index, 1);
            }
            state.currentPage = 1;
        },
        setDateRange: (state, action: PayloadAction<{start: string | null; end: string | null}>) => {
            state.dateRange = action.payload;
            state.currentPage = 1;
        },
        setMetacriticRange: (state, action: PayloadAction<[number, number]>) => {
            state.metacriticRange = action.payload;
            state.currentPage = 1;
        },
        setOrdering: (state, action: PayloadAction<string>) => {
            state.ordering = action.payload;
            state.currentPage = 1;
        },
        setViewMode: (state, action: PayloadAction<'grid' | 'list'>) => {
            state.viewMode = action.payload;
        },
        clearFilters: (state) => {
            state.searchQuery = '';
            state.selectedGenres = [];
            state.selectedPlatforms = [];
            state.selectedTags = [];
            state.selectedDevelopers = [];
            state.selectedPublishers = [];
            state.dateRange = {start: null, end: null};
            state.metacriticRange = [0 , 100];
            state.ordering = '-rating';
            state.currentPage = 1;
        },
    },
});

export const {
    setSearchQuery,
    setCurrentPage,
    toggleGenre,
    togglePlatform,
    toggleTag,
    setDateRange,
    setMetacriticRange,
    setOrdering,
    setViewMode,
    clearFilters,
} = gamesSlice.actions;

export default gamesSlice.reducer;