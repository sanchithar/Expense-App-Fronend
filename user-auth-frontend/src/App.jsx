import { Link, Routes, Route } from 'react-router-dom'
import { useContext } from 'react';
import UserContext from './context/UserContext';
import './App.css'
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Account from './pages/Account';
import UsersList from './pages/UsersList';
import Category from './pages/Category';
import ExpenseContainer from './pages/ExpenseContainer';
import { resetCategory } from './slices/category-slice';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { fetchUserCategories } from './slices/category-slice';
import { fetchUserExpenses } from './slices/expense-slice';
import PrivateRoute from './components/PrivateRoute';

function App() {
  const dispatch = useDispatch();
  const { isLoggedIn, handleLogout, user } = useContext(UserContext);

  useEffect(() => {
    if(localStorage.getItem('token')){
        //make api calls to get the categories data of that user
        dispatch(fetchUserCategories());
        dispatch(fetchUserExpenses());
    }
  },[dispatch]);

  return (
    <>
      <h1>Expense App</h1>
      <ul>
        <li><Link to="/">Home</Link></li>
        { (isLoggedIn || localStorage.getItem('token')) ? (
          <>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/account">Account</Link></li>
            { (user?.role === "admin" || user?.role === "moderator") && <li><Link to="/users-list">List Users</Link></li> }
            <li><Link to="/categories">Categories</Link></li>
            <li><Link to='/expenses'>Expenses</Link></li>
            <li><Link to="/" onClick={() => {
              handleLogout();
              dispatch(resetCategory());
            }}>Logout</Link></li>
          </>
        ) : (
          <>
            <li><Link to="/register">Register</Link></li>
            <li><Link to="/login">Login</Link></li>
          </>
        ) }
      </ul>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/register' element={<Register/>} />
        <Route path='/login' element={<Login/>} />
        {/* private routes */}
        <Route path='/dashboard' element={<PrivateRoute allowedRoles={['admin', 'user']}>
          <Dashboard/>
        </PrivateRoute>} />
        <Route path='/account' element={<PrivateRoute allowedRoles={['admin', 'moderator', 'user']}>
          <Account/>
        </PrivateRoute>} />
        <Route path='/users-list' element={<PrivateRoute allowedRoles={['admin', 'moderator']}>
          <UsersList/>
        </PrivateRoute>} />
        <Route path='categories' element={<PrivateRoute allowedRoles={['user']}>
          <Category />
        </PrivateRoute>} />
        <Route path='/expenses' element={<PrivateRoute allowedRoles={['user']}>
          <ExpenseContainer/>
        </PrivateRoute>} />
      </Routes>
    </>
  )
}

export default App
