import { Navigate } from "react-router-dom";
import { useContext } from "react";
import UserContext from "../context/UserContext";

export default function PrivateRoute({ allowedRoles, children }){
    console.log(allowedRoles);
    const token = localStorage.getItem('token');
    const { user, isLoggedIn } = useContext(UserContext);
    if(token && isLoggedIn){   // handles page reload and also to hanlde change url in address bar
        return <p>loading..</p>
    }else if(token && allowedRoles.includes(user.role)){
        return children;
    }else if(token && !allowedRoles.includes(user.role)){
        return <h2>Unauthorized</h2>
    }else{
        return <Navigate to="/login"/>
    }
}