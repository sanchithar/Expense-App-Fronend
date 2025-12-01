import { useFormik } from 'formik'
import { useContext } from 'react';
import UserContext from '../context/UserContext';
export default function Register(props){
    const { handleRegister, serverErrors } = useContext(UserContext);
    const formik = useFormik({
        initialValues: {
            username: '',
            email: '',
            password: ''
        },
        onSubmit: (values, { resetForm }) => {
            console.log("form data", values);
            handleRegister(values, resetForm);
        }
    })
    return (
        <>
        <h2>New user? Register</h2>
        { serverErrors && <p style={{ color: 'red'}}>{serverErrors}</p> }
        <form onSubmit={formik.handleSubmit}>
            <div>
            <input 
                type="text" 
                name="username"
                value={formik.values.username} 
                onChange={formik.handleChange} 
                placeholder='Enter Username'  
            />
            </div>
            <div>
            <input 
                type="text" 
                name="email"
                value={formik.values.email} 
                onChange={formik.handleChange} 
                placeholder='Enter email'  
            />
            </div>
            <div>
            <input 
                type="password" 
                name="password"
                value={formik.values.password} 
                onChange={formik.handleChange} 
                placeholder='Enter password'  
            />
            </div>
            <input type="submit" value="Register" />
        </form>
        </>
    )
}