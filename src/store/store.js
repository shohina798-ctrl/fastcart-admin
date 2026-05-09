import { configureStore } from "@reduxjs/toolkit";
import LoginAdminSlice from "../reducers/loginAdminSlice";
import CategoriesSlice from "../reducers/categoriesSlice";
import BrandsSlice from "../reducers/brandsSlice";
import ProductSlice from "../reducers/productSlice"
import OrderSlice from "../reducers/ordersSlice"

export const store = configureStore({
    reducer:{
        CategoriesSlice,
        LoginAdminSlice,
        BrandsSlice,
        ProductSlice,
        OrderSlice
    }
})