import React, { useState } from 'react';
import { AuthContext } from '../context/AuthContext';
function Login() {
    const [form, setForm] = useState({
        username: '',
        password: '',
    }); 
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };
    const { login } = React.useContext(AuthContext);
    const handleSubmit = (e) => {
        e.preventDefault();
        const storedData = JSON.parse(localStorage.getItem('userData'));
        if (storedData && storedData.username === form.username && storedData.password === form.password) {
            login(form);
            alert('Login successful!');
        } else {
            alert('Invalid username or password.');
        }
    };  
    return (
        <form onSubmit={handleSubmit}>
            <h2>Login</h2>  
            <input
                type="text"
                name="username"
                placeholder="Username"  
                onChange={handleChange}
                />
            <input  
                type="password"
                name="password"
                placeholder="Password"  
                onChange={handleChange}
                />
            <button type="submit">Login</button>
        </form>
    );
}
export default Login;