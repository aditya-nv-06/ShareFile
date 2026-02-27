import axios from 'axios'

const createPostUser = async (formData) =>{
    try{
            const baseUrl = import.meta.env.VITE_API_BASE_URL;
            const response = await axios.post(`${baseUrl}/createPost`, formData);
        return response.data;
    }catch(err){
        console.error("Error in the createPost request", err);
        throw err;
    }
}

export {
    createPostUser
}