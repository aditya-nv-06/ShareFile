import {useState, useContext, useEffect} from 'react';
import { registerUserApi } from '../utils/registerApi';
import { useNavigate } from "react-router";
import { Usercontext } from "../UserProvider";

const Register = () =>{
    //state for the Login
    const  [email,setUserEmail] = useState("");
    const [username,setUserName] = useState("");
    const [password,setPassword] = useState("");
    const { user } = useContext(Usercontext);
    
    const navigate = useNavigate();

    // Redirect if already logged in
    useEffect(() => {
        if (user && user.trim() !== '') {
            navigate('/', { replace: true });
        }
    }, [user, navigate]);

    const handleEmailChange = (e) =>{
        const useremail = e.target.value;
        setUserEmail(useremail);
    }
    const handleUserChange = (e) =>{
        const user = e.target.value;
        setUserName(user);
    }
    
    const handlePassChange = (e) =>{
        const pass = e.target.value;
        setPassword(pass);
    }

    const fetchApi = () =>{
        const data = registerUserApi(email,username,password);
        navigate('/login')
        return data;
    }

    return(
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
            <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Register</h1>
            <div className="space-y-4">
                <div>
                    <input type='email' value={email} onChange={handleEmailChange} placeholder="Email" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                </div>
                <div>
                    <input type='text' value={username} onChange={handleUserChange} placeholder="username" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                </div>
                <div>
                    <input type='password' value={password} onChange={handlePassChange} placeholder="password" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                </div>
            </div>
            <div className="mt-6">
                <button onClick={fetchApi} className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-md transition-colors">
                   Register
                </button>
            </div>
            <div className="mt-4 text-center">
                <p className="text-gray-600">
                    Already have an account?{' '}
                    <button onClick={() => navigate('/login')} className="text-blue-500 hover:text-blue-600 font-semibold">
                        Login here
                    </button>
                </p>
            </div>
        </div>
    </div>
    )
}

export default Register;