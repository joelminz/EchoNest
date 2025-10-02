import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// ⚠️ Replace these with your actual Spotify credentials
const CLIENT_ID = import.meta.env.VITE_SPOTIFY_CLIENT_ID;
const CLIENT_SECRET = import.meta.env.VITE_SPOTIFY_CLIENT_SECRET;

// 1️⃣ Get Access Token (Client Credentials Flow)
export const getAccessToken = createAsyncThunk("spotify/getToken", async () => {
  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: "Basic " + btoa(`${CLIENT_ID}:${CLIENT_SECRET}`),
    },
    body: "grant_type=client_credentials",
  });
  const data = await res.json();
  return data.access_token;
});

// 2️⃣ Fetch Spotify New Releases (Trending)
export const fetchTrending = createAsyncThunk(
  "spotify/fetchTrending",
  async (_, { getState }) => {
    const token = getState().spotify.accessToken;
    const res = await fetch("https://api.spotify.com/v1/browse/new-releases", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    return data.albums.items;
  }
);

const spotifySlice = createSlice({
  name: "spotify",
  initialState: {
    accessToken: null,
    trending: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Token
      .addCase(getAccessToken.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAccessToken.fulfilled, (state, action) => {
        state.loading = false;
        state.accessToken = action.payload;
      })
      .addCase(getAccessToken.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // Trending (new releases)
      .addCase(fetchTrending.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTrending.fulfilled, (state, action) => {
        state.loading = false;
        state.trending = action.payload;
      })
      .addCase(fetchTrending.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default spotifySlice.reducer;
