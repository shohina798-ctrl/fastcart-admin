import { createSlice } from "@reduxjs/toolkit"
import { loginAdmin } from "../api/api"

const initialState = {
    data: null,
    loading: false,
    error: null
}

const LoginAdminSlice = createSlice({
    name: 'loginAdmin',
    initialState,
    extraReducers: (builder) => {
        builder
        .addCase(loginAdmin.pending, (state) => {
            state.loading = true
            state.error = null
            state.data = null
        })
        .addCase(loginAdmin.fulfilled, (state, action) => {
            state.data = action.payload
            state.error = null
            state.loading = false
        })
        .addCase(loginAdmin.rejected, (state, action) => {
            state.loading = false
            state.error = action.payload.message || 'Failed'
            state.data = null
        })
    }
})
export default LoginAdminSlice.reducer