import { useFormik } from 'formik'
import { useContext } from 'react';
import UserContext from '../context/UserContext';
export default function Login(props){
    const { handleLogin, serverErrors } = useContext(UserContext);
    const formik = useFormik({
        initialValues: {
            email: '',
            password: ''
        },
        onSubmit: (values, { resetForm }) => {
            handleLogin(values, resetForm);
            
        }
    })
    return (
        <>
        <h2>Login</h2>
        { serverErrors && <p style={{ color: 'red'}}>{serverErrors}</p> }
        <form onSubmit={formik.handleSubmit}>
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
            <input type="submit" value="Login" />
        </form>
        </>
    )
}