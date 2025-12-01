import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../config/axios";

export const fetchUserExpenses = createAsyncThunk("expense/fetchUserExpenses", async(undefined, { rejectWithValue }) => {
    try{
        const response = await axios.get('/api/expenses', { headers: { Authorization: localStorage.getItem('token')}});
        console.log('fetch', response.data)
        return response.data;
    }catch(err){
        console.log(err);
    }
});

export const createExpense = createAsyncThunk("expense/createExpense", async({ form, resetForm }, { rejectWithValue }) => {
    try{
        const response = await axios.post('/api/expenses', form, { headers: { Authorization: localStorage.getItem('token')}});
        resetForm();
        return response.data;
    }catch(err){
        return rejectWithValue(err.response.data.error);
    }
})

const expenseSlice = createSlice({
    name: "expense",
    initialState: {
        data: [],
        errors: null,
        loading: false
    },
    reducers: {
        resetExpense: (state) => {
            state.data = [],
            state.errors = null,
            state.loading = false
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchUserExpenses.fulfilled, (state,action) => {
                state.data = action.payload;
            })
            .addCase(createExpense.fulfilled, (state, action) => {
                state.data.push(action.payload);
            })
            .addCase(createExpense.rejected, (state, action) => {
                state.errors = action.payload;
            })
    }  
});

export const { resetExpense } = expenseSlice.actions;
export default expenseSlice.reducer;