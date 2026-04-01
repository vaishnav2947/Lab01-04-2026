import logo from './logo.svg';
import './App.css';
import Dashboard from './components/Dashboard';
import { useContext, useState } from 'react';
import { AuthContext } from './context/AuthContext';
import Login from './components/Login';
import Register from './components/Register';

function App() {
  const { user } = useContext(AuthContext);
  const [page, setPage] = useState('login');
  if(user) return <Dashboard />;
  return (
    <div>
      <button onClick={() => setPage('login')}>Login</button>
      <button onClick={() => setPage('register')}>Register</button>
      {page === 'login' && <Login />} {page === 'register' && <Register />}
    </div>
  );
}

export default App;
