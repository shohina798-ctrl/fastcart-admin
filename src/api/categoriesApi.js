import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosRequest } from "../utils/axiosRequest";

export const getCategories = createAsyncThunk(
    "others/getCategories",
    async (_, { rejectWithValue }) => { 
        try {
            const response = await axiosRequest.get('/api/Category')
            return response.data;
        }
        catch (error) {
                return rejectWithValue(
                error.response?.data?.message || error.message
            );
        }
    }
)

export const postCategories = createAsyncThunk(
  "others/postCategories",
  async (obj, {dispatch, rejectWithValue}) => {
    try { 
         await axiosRequest.post('/api/Category', obj);
        dispatch(getCategories())  
    } 
    catch (error) {
        return rejectWithValue(
            error.response?.data?.message || error.message
        );
    }
  }
);

export const putCategories = createAsyncThunk(
  "others/putCategories",
  async (newData, {dispatch, rejectWithValue}) => {
    try {
        await axiosRequest.put(`/api/Category`, newData);
        dispatch(getCategories())
    } 
    catch (error) {
            return rejectWithValue(
            error.response?.data?.message || error.message
        );
    }
  }
);

export const deleteCategories = createAsyncThunk(
  "others/deleteCategories",
  async (id, {dispatch, rejectWithValue}) => {    
    try {
        await axiosRequest.delete(`/api/Category/${id}`);
         dispatch(getCategories()) 
    } 
    catch (error) { 
            return rejectWithValue(
            error.response?.data?.message || error.message
        );
    }
  }
);