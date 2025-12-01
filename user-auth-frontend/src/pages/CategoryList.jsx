import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { removeCategory, assignEditId, resetEditId } from "../slices/category-slice";
export default function CategoryList(){
    const dispatch = useDispatch();
    const { data, editId } = useSelector((state) => {
        return state.category;
    });
    
    //call function when component unmounts
    //set editId to null when the user navigates from the page
    useEffect(() => {
        console.log('component mounted');
        return() => {
            console.log('component unmounted');
            dispatch(resetEditId());
            // dispatch(assignEditId(null)); //clean-up code
        }
    },[])

    const handleCancel = () => {
            dispatch(resetEditId());
        }
    
        const handleRemove = (id) => {
            const userConfirm = window.confirm("Are you sure?")
            if(userConfirm){
                dispatch(removeCategory(id))
            }
        }
    return (
        <>
            <ul>
                { data.map((ele) => {
                     return <li key={ele._id}>{ele.name}
                    <button onClick={() => {
                        dispatch(assignEditId(ele._id))
                    }}>Edit</button>
                    <button onClick={() => {
                        handleRemove(ele._id);
                    }}>Remove</button>
                    {ele._id == editId && <button onClick={handleCancel}>cancel</button>}
                    </li>
                })}
            </ul>
        </>
    )
}