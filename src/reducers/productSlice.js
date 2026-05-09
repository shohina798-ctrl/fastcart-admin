import { createSlice } from "@reduxjs/toolkit"
import { deleteProduct, getProduct, getProductById, postProduct, putProduct } from "../api/productApi"

const initialState = {
    data: [],
    loading: false,
    error: null,
    productId: [],
}

const ProductSlice = createSlice({
    name : "products",
    initialState,
    extraReducers: (builder) => {
        builder
        .addCase(getProduct.pending, (state) => {
            state.loading = true,
            state.error = null
        })
        .addCase(getProduct.fulfilled, (state, action) => {
            state.loading = false,
            state.error = null
            state.data = action.payload;
        })
        .addCase(getProduct.rejected, (state, action) => {
            state.loading = false,
            state.error = action.error.message || 'Failed'
            console.log(action)
        })

        .addCase(getProductById.pending, (state) => {
            state.loadingProductId = true,
            state.errorProductId = null
        })
        .addCase(getProductById.fulfilled, (state, action) => {
            state.loadingProductId = false,
            state.errorProductId = null
            state.productId = action.payload.data;
        })
        .addCase(getProductById.rejected, (state, action) => {
            state.loadingProductId = false,
            state.errorProductId = action.error.message || 'Failed'
        })

        .addCase(postProduct.pending, (state) => {
            state.loading = true,
            state.error = null
        })
        .addCase(postProduct.fulfilled, (state) => {
            state.loading = false,
            state.error = null 
        })
        .addCase(postProduct.rejected, (state, action) => {
            state.loading = false,
            state.error = action.payload || 'Failed'
        })

        .addCase(putProduct.pending, (state) => {
            state.loading = true,
            state.error = null
        })
        .addCase(putProduct.fulfilled, (state) => {
            state.loading = false,
            state.error = null
        })
        .addCase(putProduct.rejected, (state, action) => {
            state.loading = false,
            state.error = action.payload || 'Failed'
        })

        .addCase(deleteProduct.pending, (state) => {
            state.loading = true,
            state.error = null
        })
        .addCase(deleteProduct.fulfilled, (state) => {
            state.loading = false,
            state.error = null 
        })
        .addCase(deleteProduct.rejected, (state, action) => {
            state.loading = false,
            state.error = action.payload || 'Failed'
        })
    }
})
export default ProductSlice.reducer