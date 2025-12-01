import { useSelector } from "react-redux"
import ExpenseForm from "./ExpenseForm";
import ExpenseTable from "./ExpenseTable";
export default function ExpenseContainer(){
    const { data } = useSelector((state) => {
        return state.expense;
    })
    return(
        <>
        <h2>Listing Expenses - {data.length}</h2>
        <ExpenseTable />
        <ExpenseForm />
        </>
    )
}