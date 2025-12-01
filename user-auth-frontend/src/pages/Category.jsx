import { useSelector } from "react-redux";
import CategoryForm from "./CategoryForm";
import CategoryList from "./CategoryList";

export default function Category(props){
    
    const { data } = useSelector((state) => {
        return state.category;
    });
    

    return(
        <>
        <h2>Listing Categories - {data.length}</h2>
        <CategoryList />
        <CategoryForm />
        </>
    )
}



















//if we use Category provider then the below code will be used
// import { useState,useEffect,useContext } from "react"
// import { useFormik } from "formik";
// import axios from "../config/axios";
// import CategoryContext from "../context/CategoryContext"
// export default function Category(){
//     const {categories, handleAdddCategory, dispatch, editId, handleUpdate} = useContext(CategoryContext);
//     const [category, setCategory] = useState([]);

//     useEffect(() => {
//                 const fetchCategories = async() => {
//                     try{
//                         const response = await axios.get('/api/category', {headers: { Authorization: localStorage.getItem('token')}});
//                         setCategory(response.data)
//                     }catch(err){
//                         console.log(err.message);
//                     }
//                 }
//                 fetchCategories();
//         },[])

//     const handleRemoveCategory = async(id) => {
//             const userConfirm = window.confirm("Are you sure?")
//             if(userConfirm){
//                 try{
//                     const response = await axios.delete(`/api/category/${id}`, { headers: { Authorization: localStorage.getItem('token')}})
//                     const newArr = category.filter(ele => ele._id != response.data._id);
//                     setCategory(newArr);
//                 }catch(err){
//                     console.log(err.message);
//                 }
//             }
//         }

//     if(!categories){
//         return <p>loading...</p>
//     }

//     const formik = useFormik({
//         initialValues: {
//             name: ''
//         },
//         onSubmit: (values, { resetForm }) => {
//             if(editId){
//                 handleUpdate(values, resetForm, editId)
//             }
//             else{
//                 handleAdddCategory(values, resetForm);
//             }
//         }
//     })
//     useEffect(() => {
//         if(editId){
//             const category = categories.find((ele) => ele._id === editId);
//             formik.setValues({
//                 name: category.name
//             })
//         }
//     }, [editId])

//     return(
//         <>
//         <h2>Categories</h2>
//         <h3>Listing Categories</h3>
//         <table>
//             <tbody>
//             {category.map((ele) => {
//                 return <tr key={ele._id}>
//                     <td>{ele.name}<button onClick={() => {
//                         dispatch({ type: "SET_EDIT_ID", payload: ele._id })
//                     }}>Edit</button> <button onClick={() => {
//                         handleRemoveCategory(ele._id)
//                     }}>Delete</button></td></tr>
//             })}
//             </tbody>
//         </table>
//         <h3>{ editId ? 'Edit': 'Add'} Category</h3>
//         <form onSubmit={formik.handleSubmit}>
//             <div>
//             <input 
//                 type="text" 
//                 name="name"
//                 value={formik.values.name} 
//                 onChange={formik.handleChange} 
//                 placeholder='Enter Category Name'  
//             />
//             </div>
//             <input type="submit" value="Submit" />
//         </form>
//         </>
//     )
// }