import { createSlice } from "@reduxjs/toolkit"
import { deleteCategories, getCategories, postCategories, putCategories } from "../api/categoriesApi"

const initialState = {
    data: [],
    loading: false,
    error: null
}

const CategoriesSlice = createSlice({
    name : "categories",
    initialState,
    extraReducers: (builder) => {
        builder
        .addCase(getCategories.pending, (state) => {
            state.loading = true,
            state.error = null
        })
        .addCase(getCategories.fulfilled, (state, action) => {
            state.loading = false,
            state.error = null
            state.data = action.payload;
        })
        .addCase(getCategories.rejected, (state, action) => {
            state.loading = false,
            state.error = action.payload || 'Failed'
        })

        .addCase(postCategories.pending, (state) => {
            state.loading = true,
            state.error = null
        })
        .addCase(postCategories.fulfilled, (state) => {
            state.loading = false,
            state.error = null 
        })
        .addCase(postCategories.rejected, (state, action) => {
            state.loading = false,
            state.error = action.payload || 'Failed'
        })

        .addCase(putCategories.pending, (state) => {
            state.loading = true,
            state.error = null
        })
        .addCase(putCategories.fulfilled, (state) => {
            state.loading = false,
            state.error = null
        })
        .addCase(putCategories.rejected, (state, action) => {
            state.loading = false,
            state.error = action.payload || 'Failed'
        })

        .addCase(deleteCategories.pending, (state) => {
            state.loading = true,
            state.error = null
        })
        .addCase(deleteCategories.fulfilled, (state) => {
            state.loading = false,
            state.error = null 
        })
        .addCase(deleteCategories.rejected, (state, action) => {
            state.loading = false,
            console.log(action)
            state.error = action.payload || 'Failed'
        })
    }
})
export default CategoriesSlice.reducer