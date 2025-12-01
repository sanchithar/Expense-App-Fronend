import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../config/axios.js';

export const fetchUserCategories = createAsyncThunk("category/fetchUserCategories", async(undefined, { rejectWithValue }) => {
    try{
        const response = await axios.get('/api/category', { headers: { Authorization: localStorage.getItem('token')}});
        return response.data;
    }catch(err){
        console.log(err);
    }
});

export const createCategory = createAsyncThunk("category/createCategory", async({ formData, handleReset } , { rejectWithValue }) => {
    try{
        const response = await axios.post('/api/category', formData, { headers: { Authorization: localStorage.getItem('token')}})
        console.log(response.data);
        handleReset();
        return response.data;
    }catch(err){
        return rejectWithValue(err.response.data.error);
    }
});

export const removeCategory = createAsyncThunk("category/removeCategory", async(id, { rejectWithValue }) => {
    try{
        const response = await axios.delete(`/api/category/${id}`, { headers: { Authorization: localStorage.getItem('token')}});
        return response.data;
    }catch(err) {
        return err.message;
    }
});

export const updateCategory = createAsyncThunk("category/updateCategory", async({ editId, formData, handleReset}, { rejectWithValue }) => {
    try{
        const response = await axios.put(`/api/category/${editId}`, formData, { headers: { Authorization: localStorage.getItem('token')}});
        handleReset();
        return response.data;
    }catch(err){
        return rejectWithValue(err.response.data.error);
    }
});


const categorySlice = createSlice({
    name: "category",
    initialState: {
        data: [],
        errors: null,
        loading: false,
        editId: null,
    },
    reducers: {
        resetCategory: (state) => {
            state.data = [],
            state.errors = null,
            state.loading = false
        },
        assignEditId: (state, action) => {
            state.editId = action.payload;
        },
        resetEditId: (state) => {
            state.editId = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchUserCategories.fulfilled, (state, action) => {
                state.data = action.payload;
            })
            .addCase(createCategory.fulfilled, (state, action) => {
                state.data.push(action.payload);
                state.errors = null;
            })
            .addCase(createCategory.rejected, (state, action) => {
                state.errors = action.payload;
            })
            .addCase(removeCategory.fulfilled, (state, action) => {
                const idx = state.data.findIndex(ele => ele._id == action.payload._id);
                state.data.splice(idx, 1);
            })
            .addCase(removeCategory.rejected, (state, action) => {
                state.errors = action.payload;
            })
            .addCase(updateCategory.fulfilled, (state,action) => {
                const idx = state.data.findIndex(ele => ele._id == action.payload._id);
                state.data[idx] = action.payload;
                state.editId = null;
            })
            .addCase(updateCategory.rejected, (state, action) => {
                state.errors = action.payload;
            })
    }
});

export const { resetCategory, assignEditId, resetEditId } = categorySlice.actions;

export default categorySlice.reducer;

/* IMPORTANT
state - {
data: [],
error: null
}

ADD 
useState + useReducer
    return { ...state, data: [...state.data, obj]}
rtk 
    state.data.push(obj)

REMOVE
useState + useReducer
    return { ...state, data: state.data.filter(ele => ele._id != obj._id) }
rtk
    const idx = state.data.findIndex(ele => ele._id == obj._id)
    state.data.splice(idx,1)

UPDATE
useState + useReducer
    return { ...state, data: state.data.map(ele => {
        if(ele._id == obj._id){
            return { ...obj}
        }else {
            return {...ele}
        }
    })}
rtk
    const idx = state.data.findIndex(ele => ele._id == obj._id)
    state.data[idx] = obj
 */