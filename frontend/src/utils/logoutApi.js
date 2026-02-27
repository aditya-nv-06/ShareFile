import axios from 'axios';

const baseUrl = import.meta.env.VITE_API_BASE_URL;

const logoutUser = async () => {
    try {
        const response = await axios.post(`${baseUrl}/logout`, {});
        delete axios.defaults.headers["Authorization"];
        return response;
    } catch {
        console.error("Error in the logout");
    }
};

export {
    logoutUser
};