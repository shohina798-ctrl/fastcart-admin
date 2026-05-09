import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosRequest } from "../utils/axiosRequest";

export const getOrder = createAsyncThunk(
    "product/getOrder",
    async (_, { rejectWithValue }) => { 
        try {
            const response = await axiosRequest.get('/api/Order')
            return response.data;
        }
        catch (error) {
                return rejectWithValue(
                error.response?.data?.message || error.message
            );
        }
    }
)

export const postOrder = createAsyncThunk(
  "product/postOrder",
  async (obj, {dispatch, rejectWithValue}) => {
    try { 
         await axiosRequest.post('/api/Order', obj);
        dispatch(getOrder())  
    } 
    catch (error) {
        return rejectWithValue(
            error.response?.data?.message || error.message
        );
    }
  }
);

export const putOrder = createAsyncThunk(
  "product/putOrder",
  async (newData, {dispatch, rejectWithValue}) => {
    try {
        await axiosRequest.put(`/api/Order`, newData);
        dispatch(getOrder())
    } 
    catch (error) {
            return rejectWithValue(
            error.response?.data?.message || error.message
        );
    }
  }
);

export const deleteOrder = createAsyncThunk(
  "orders/deleteOrder",
  async (id, {dispatch, rejectWithValue}) => {    
    try {
        await axiosRequest.delete(`/api/Order/${id}`);
         dispatch(getOrder()) 
    } 
    catch (error) { 
            return rejectWithValue(
            error.response?.data?.message || error.message
        );
    }
  }
);