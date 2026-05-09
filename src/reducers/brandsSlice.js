import { createSlice } from "@reduxjs/toolkit"
import { deleteBrands, getBrands, postBrands, putBrands } from "../api/brandsApi"

const initialState = {
    data: [],
    loading: false,
    error: null
}

const BrandsSlice = createSlice({
    name : "brands",
    initialState,
    extraReducers: (builder) => {
        builder
        .addCase(getBrands.pending, (state) => {
            state.loading = true,
            state.error = null
        })
        .addCase(getBrands.fulfilled, (state, action) => {
            state.loading = false,
            state.error = null
            state.data = action.payload
        })
        .addCase(getBrands.rejected, (state, action) => {
            state.loading = false,
            state.error = action.payload.message || 'Failed'
        })

        .addCase(postBrands.pending, (state) => {
            state.loading = true,
            state.error = null
        })
        .addCase(postBrands.fulfilled, (state) => {
            state.loading = false,
            state.error = null
        })
        .addCase(postBrands.rejected, (state, action) => {
            state.loading = false,
            state.error = action.payload || 'Failed'
        })

        .addCase(putBrands.pending, (state) => {
            state.loading = true,
            state.error = null
        })
        .addCase(putBrands.fulfilled, (state) => {
            state.loading = false,
            state.error = null
        })
        .addCase(putBrands.rejected, (state, action) => {
            state.loading = false,
            state.error = action.payload || 'Failed'
        })

        .addCase(deleteBrands.pending, (state) => {
            state.loading = true,
            state.error = null
        })
        .addCase(deleteBrands.fulfilled, (state) => {
            state.loading = false,
            state.error = null
        })
        .addCase(deleteBrands.rejected, (state, action) => {
            state.loading = false,
            state.error = action.payload || 'Failed'
        })
    }
})
export default BrandsSlice.reducer