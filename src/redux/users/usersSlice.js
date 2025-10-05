import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios"

const API = "https://dummyjson.com/users"

export const getUser = createAsyncThunk(
    "fetch/users",
    async (__, thunkAPI) => {
        try {
            const res = await axios.get(API)
            return res, data
        } catch (error) {
            return thunkAPI.rejectWithValue("not found 404")
        }
    }
)


const userSlice = createSlice({
    name: "user",
    initialState: {
        list: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder 
         .addCase(getUser.pending, (state) => {
            state.loading = true;
            state.error = null
         })
         .addCase(getUser.fulfilled, (state, action) => {
            state.list = action.payload;
            state.loading = false;
         })
         .addCase(getUser.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload
         })
    }
})

export default userSlice.reducer