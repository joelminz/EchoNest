import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./slices/ThemeSlice"
import authReducer from './slices/AuthSlice'
import spotifyReducer from './slices/SpotifySlice'

export const store= configureStore({
    reducer:{
        theme:themeReducer,
        auth:authReducer,
        spotify: spotifyReducer
    }
})