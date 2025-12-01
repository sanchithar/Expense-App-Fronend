import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import { createCategory, updateCategory } from "../slices/category-slice";

export default function CategoryForm(){
    const dispatch = useDispatch();
    const { data, errors, editId } = useSelector((state) => {
        return state.category;
    })
    const [name, setName] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = {
            name: name
        }
        const handleReset = () => {
            setName('')
        }
        if(editId){
            dispatch(updateCategory({ editId, formData, handleReset}))
        }else{
            dispatch(createCategory({ formData, handleReset }));
        }
    }

    useEffect(() => {  //pre filling the form with the values
        if(editId){
            const category = data.find(ele => ele._id == editId);
            setName(category.name);
        } else{
            setName('');
        }
    },[editId]);

    return(
        <>
        <h2>{editId ? 'Edit': 'Add'} Category</h2>
        { errors && <p style={{ color: 'red'}}>{errors}</p>}
        <form onSubmit={handleSubmit}>
            <input type="text"
                   value={name} 
                   onChange={(e) => setName(e.target.value)} 
                   placeholder="Enter Name" />
            <input type="submit" />
        </form>
        </>
    )
}