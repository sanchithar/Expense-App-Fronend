import { useReducer, useEffect } from "react";
import UserContext from "../context/UserContext";
import axios from "../config/axios";
import { useNavigate } from 'react-router-dom';
import { useDispatch } from "react-redux";
import { fetchUserCategories } from "../slices/category-slice";
import { fetchUserExpenses } from "../slices/expense-slice";

const userReducer = (state, action) => {
    switch(action.type){
        case "LOGIN" : {
            return {...state, isLoggedIn: true, user: action.payload, serverErrors: ''}
        }
        case "LOGOUT" : {
            return {...state, isLoggedIn: false, user: null}
        }
        case "SET_SERVER_ERRORS" : {
            return {...state, serverErrors: action.payload}
        }
        default: {
            return {...state}
        }
    }
}

export default function AuthProvider(props){
    const reduxDispatch = useDispatch();
    const navigate = useNavigate();
    //state
    const [State, dispatch] = useReducer(userReducer, {
        user: null,
        isLoggedIn: false,
        serverErrors: '',
    });
    

    //Handles page reload ie. to overcome user is null error
    useEffect(() => {
        if(localStorage.getItem('token')){
            const fetchUser = async () => {
                try{
                    const response = await axios.get('/users/account', {headers: { Authorization: localStorage.getItem('token')}});
                    dispatch({ type: "LOGIN", payload: response.data });
                }catch(err){
                    alert(err.message);
                }
            }
            fetchUser();
        }
    },[])

    const handleRegister = async (formData, resetForm) => {
        //api call
        try{
            const response = await axios.post('/users/register', formData);
            console.log(response.data);
            alert('succesfully registered')
            resetForm();
            dispatch({ type: "SET_SERVER_ERRORS", payload: ''})
            navigate('/login');
        } catch(err){
            dispatch({ type: "SET_SERVER_ERRORS", payload: err.response.data.error })
        }
    }

    const handleLogin = async (formData, resetForm) => {
        try{
            const response = await axios.post('/users/login', formData);
            localStorage.setItem('token', response.data.token);
            //to get user information
            const userResponse = await axios.get('/users/account', { headers: { Authorization: localStorage.getItem('token')}});
            resetForm();
            alert('successsfully logged in');
            //redux dispatch 
            reduxDispatch(fetchUserCategories());
            reduxDispatch(fetchUserExpenses());
            //useReducer hook dispatch
            dispatch({ type: "LOGIN", payload: userResponse.data })
            navigate('/dashboard');
        }catch(err){
            dispatch({ type: "SET_SERVER_ERRORS", payload: err.response.data.error })
        }
    }

    const handleLogout = () => {
        localStorage.removeItem('token');
        dispatch({ type: "LOGOUT" });
    }

    //functionality
    return (
        <UserContext.Provider value={{...State, handleRegister, handleLogin, handleLogout}}>
            { props.children } {/*ie app which is wrapped around in main.jsx*/}
        </UserContext.Provider>
    )
}