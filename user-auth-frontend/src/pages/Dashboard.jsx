import { useContext } from "react"
import UserContext from "../context/UserContext"
import { useDispatch, useSelector } from 'react-redux';

export default function Dashboard(props){
    //alias as both category and expense has data (same name) in their initaial state
    const { data: categoryData} = useSelector((state) => {
        return state.category
    })
    const { data: expenseData} = useSelector((state) => {
        return state.expense
    })
    const { user } = useContext(UserContext);

    if(!user){
        return <p>loading...</p>
    }
    return (
        <>
        <h2>Dashboard</h2>
        <h3>Welcome {user.username}!</h3>
        <p>Total Categories - {categoryData.length}</p>
        <p>Total Expenses - {expenseData.length}</p>
        </>
    )
}