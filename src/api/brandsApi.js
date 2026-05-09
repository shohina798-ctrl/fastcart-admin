import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosRequest } from "../utils/axiosRequest";

export const getBrands = createAsyncThunk(
    "others/getBrands",
    async (_, { rejectWithValue }) => { 
        try {
            const response = await axiosRequest.get('/api/Brand')
            return response.data;
        }
        catch (error) {
                return rejectWithValue(
                error.response?.data?.message || error.message
            );
        }
    }
)

export const postBrands = createAsyncThunk(
  "others/postBrands",
  async (newData, {rejectWithValue, dispatch}) => {
    try {
        await axiosRequest.post('/api/Brand', newData);
        dispatch(getBrands())
    } 
    catch (error) {
        return rejectWithValue (
            error.response?.data?.message || error.message
        );
    }
  }
);

export const putBrands = createAsyncThunk(
  "others/putBrands",
  async (newData, {rejectWithValue, dispatch}) => {
    try {
        await axiosRequest.put(`/api/Brand`, newData);
        dispatch(getBrands())
    } 
    catch (error) {
        return rejectWithValue (
            error.response?.data?.message || error.message
        );
    }
  }
);

export const deleteBrands = createAsyncThunk(
  "others/deleteBrands",
  async (id, {rejectWithValue, dispatch}) => {
    try {
        await axiosRequest.delete(`/api/Brand/${id}`);
        dispatch(getBrands())
    } 
    catch (error) {
        return rejectWithValue (
            error.response?.data?.message || error.message
        );
    }
  }
);