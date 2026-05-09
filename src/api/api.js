import { createAsyncThunk } from "@reduxjs/toolkit"
import { axiosRequest } from "../utils/axiosRequest"

export const loginAdmin = createAsyncThunk(
  "login/loginAdmin",
  async (data, { rejectWithValue }) => {
    try {
      const response = await axiosRequest.post(`/api/Account/login`, data);
      if (response.data) {
        console.log(response.data)
        localStorage.setItem("accessToken", response.data.data);
      }
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Error");
    }
  }
);


