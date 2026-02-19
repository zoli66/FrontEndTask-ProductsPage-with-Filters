import { configureStore } from "@reduxjs/toolkit";
import { gamesApi } from "../features/games/gamesApi";
import  gamesReducer from "../features/games/gamesSlice"

export const store = configureStore({
    reducer: {
        [gamesApi.reducerPath]: gamesApi.reducer,
        games: gamesReducer,
    },
    middleware: (getDefaultMiddleWare) =>
        getDefaultMiddleWare().concat(gamesApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;