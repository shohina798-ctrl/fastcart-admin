import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosRequest } from "../utils/axiosRequest";

export const getProduct = createAsyncThunk(
    "product/getProduct",
    async (_, { rejectWithValue }) => { 
        try {
            const response = await axiosRequest.get('/api/Product')
            return response.data;
        }
        catch (error) {
                return rejectWithValue(
                error.response?.data?.message || error.message
            );
        }
    }
)

export const getProductById = createAsyncThunk(
    "product/getProductById",
    async (id, { rejectWithValue }) => { 
        try {
            const response = await axiosRequest.get(`/api/Product/${id}`)
            return response.data;
        }
        catch (error) {
                return rejectWithValue(
                error.response?.data?.message || error.message
            );
        }
    }
)

export const postProduct = createAsyncThunk(
  "product/postProduct",
  async (obj, {dispatch, rejectWithValue}) => {
    try { 
        const response = await axiosRequest.post('/api/Product', obj);
        dispatch(getProduct())  
        return response.data
    } 
    catch (error) {
        return rejectWithValue(
            error.response?.data?.message || error.message
        );
    }
  }
);

export const putProduct = createAsyncThunk(
  "product/putProduct",
  async (newData, {dispatch, rejectWithValue}) => {
    try {
        console.log(newData)
        await axiosRequest.put(`/api/Product`, newData);
        dispatch(getProduct())
    } 
    catch (error) {
            return rejectWithValue(
            error.response?.data?.message || error.message
        );
    }
  }
);

export const deleteProduct = createAsyncThunk(
  "product/deleteProduct",
  async (id, {dispatch, rejectWithValue}) => {    
    try {
        await axiosRequest.delete(`/api/Product/${id}`);
         dispatch(getProduct()) 
    } 
    catch (error) { 
            return rejectWithValue(
            error.response?.data?.message || error.message
        );
    }
  }
);