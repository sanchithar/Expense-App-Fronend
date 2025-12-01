import { useReducer, useEffect } from "react";
import CategoryContext from "../context/CategoryContext";
import axios from "../config/axios";

const categoryReducer = (state, action) => {
    switch (action.type) {
        case "LIST_CATEGORIES": {
            return {...state, categories: action.payload};
        }
        case "ADD_CATEGORY": {
            return {...state, categories: [...state.categories, action.payload]};
        }
        case "SET_EDIT_ID": {
            return {...state, editId: action.payload};
        }
        case "UPDATE_CATEGORY": {
            const updatedArr = state.categories.map((ele) => {
                if(ele._id === action.payload._id){
                    return action.payload;
                }else{
                    return ele;
                }
            })
            return {...state, categories: updatedArr, editId: null }
        }

    }

}

export default function CategoryProvider(props){
    const [State, dispatch] = useReducer(categoryReducer,{
        categories: [],
        editId: null,
    })

    useEffect(() => {
        if(localStorage.getItem('token')){
            const fetchCategories = async() => {
                try{
                    const response = await axios.get('/api/category', {headers: { Authorization: localStorage.getItem('token')}});
                    dispatch({ type: "LIST_CATEGORIES", payload: response.data });
                }catch(err){
                    console.log(err.message);
                }
            }
            fetchCategories();
        }
    },[])

    const handleAdddCategory = async(formData, resetForm) => {
        try{
            const response = await axios.post('/api/category', formData, { headers: { Authorization: localStorage.getItem('token')}})
            dispatch({ type: "ADD_CATEGORY", payload: response.data });
            resetForm();
            alert('Succesfully added')
        }catch(err){
            console.log(err)
        }
    }

    const handleUpdate = async(formData, resetForm, editId) => {
        try{
            const response = axios.put(`/api/category/${editId}`, formData, { headers: { Authorization: localStorage.getItem('token')} })
            dispatch({ type: "UPDATE_CATEGORY", payload: response.data });
            resetForm();
            alert('Succesfully updated')
        }catch(err){
            console.log(err)
        }
    }

    
    //functionality
    return (
        <CategoryContext.Provider value={{...State, handleAdddCategory, dispatch, handleUpdate}}>
            { props.children } {/*ie app which is wrapped around in main.jsx*/}
        </CategoryContext.Provider>
    )
}