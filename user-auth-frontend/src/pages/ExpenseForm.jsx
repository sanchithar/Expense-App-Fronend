import { useSelector, useDispatch } from "react-redux"
import { useState } from "react";
import { createExpense } from "../slices/expense-slice";
export default function ExpenseForm(){
    const dispatch = useDispatch();
    const { data } = useSelector((state) => {
        return state.category;
    })
    const [form, setForm] = useState({
        title: '',
        expenseDate: '',
        amount: '',
        category: '',
        description: ''
    })

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        const resetForm = () => {
            setForm({
                title:"",
                expenseDate:"",
                amount:"",
                category:""
            })
        }
        dispatch(createExpense({form, resetForm}))
    }
    

    return (
        <>
        <h2>Add expense</h2>
        <form onSubmit={handleSubmit}>
            <div>
                <input 
                    type="text"
                    placeholder="Enter title"
                    value={form.title}
                    name="title"
                    onChange={handleChange}
                />
            </div>
            <div>
                <input 
                    type="date"
                    value={form.expenseDate}
                    name="expenseDate"
                    onChange={handleChange}
                />
            </div>
            <div>
                <select 
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                >
                    <option value="">Select Category</option>
                    { data.map((ele) => {
                        return <option 
                                    key={ele._id} 
                                    value={ele._id}
                                >{ele.name}</option>
                    })}
                </select>
            </div>
            <div>
                <input
                    type="number"
                    value={form.amount}
                    name="amount"
                    placeholder="Enter amount"
                    onChange={handleChange}
                />
            </div>
            <div>
                <input 
                    type="text"
                    placeholder="Enter description"
                    value={form.description}
                    name="description"
                    onChange={handleChange}
                />
            </div>
            <div>
                <input type="submit" />
            </div>
        </form>
        </>
    )
}