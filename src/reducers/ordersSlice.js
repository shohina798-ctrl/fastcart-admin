import { createSlice } from "@reduxjs/toolkit"
import { deleteOrder, getOrder, postOrder, putOrder } from "../api/ordersApi"

const initialState = {
    data: [],
    loading: false,
    error: null
}

const OrderSlice = createSlice({
    name : "orders",
    initialState,
    extraReducers: (builder) => {
        builder
        .addCase(getOrder.pending, (state) => {
            state.loading = true,
            state.error = null
        })
        .addCase(getOrder.fulfilled, (state, action) => {
            state.loading = false,
            state.error = null
            state.data = action.payload;
        })
        .addCase(getOrder.rejected, (state, action) => {
            state.loading = false,
            state.error = action.error.message || 'Failed'
            console.log(action)
        })

        .addCase(postOrder.pending, (state) => {
            state.loading = true,
            state.error = null
        })
        .addCase(postOrder.fulfilled, (state) => {
            state.loading = false,
            state.error = null 
        })
        .addCase(postOrder.rejected, (state, action) => {
            state.loading = false,
            state.error = action.payload || 'Failed'
        })

        .addCase(putOrder.pending, (state) => {
            state.loading = true,
            state.error = null
        })
        .addCase(putOrder.fulfilled, (state) => {
            state.loading = false,
            state.error = null
        })
        .addCase(putOrder.rejected, (state, action) => {
            state.loading = false,
            state.error = action.payload || 'Failed'
        })

        .addCase(deleteOrder.pending, (state) => {
            state.loading = true,
            state.error = null
        })
        .addCase(deleteOrder.fulfilled, (state) => {
            state.loading = false,
            state.error = null 
        })
        .addCase(deleteOrder.rejected, (state, action) => {
            state.loading = false,
            state.error = action.payload || 'Failed'
        })
    }
})
export default OrderSlice.reducer