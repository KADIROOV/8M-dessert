import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    desserts: [],
    totalPrice: 0,
    totalAmout: 0,
};

const dessertsSlice = createSlice({
    name: "desserts",
    initialState,
    reducers: {
        addDesert: (state, { payload }) => {
            dessertsSlice.caseReducers.calculateTotal();
        },
        removeDessert: (state, { payload }) => {
            dessertsSlice.caseReducers.calculateTotal();
        },
        clearDessert: (state, { payload }) => {
            dessertsSlice.caseReducers.calculateTotal();
        },
        calculateTotal: (state) => {
            dessertsSlice.caseReducers.calculateTotal();
        },
    }
});

export const { addDesert, removeDessert, clearDessert } = dessertsSlice.actions;
export default dessertsSlice.reducer;