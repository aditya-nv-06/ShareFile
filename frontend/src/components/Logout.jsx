import { useNavigate } from "react-router";
import { logoutUser } from "../utils/logoutApi";
import { useContext } from "react";
import { Usercontext } from "../UserProvider";


const Logout = ({user}) =>{
    const navigate = useNavigate();
    const { update } = useContext(Usercontext);

    return (
        <button 
            className="bg-red-500 hover:bg-red-600 active:bg-red-700 text-white font-bold py-2 px-6 rounded-md transition-colors duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            onClick={() => {
                logoutUser(user);
                update(''); // Clear user context and localStorage
                navigate('/login');
            }}
        >
            Logout
        </button>
    )
}

export default Logout;
