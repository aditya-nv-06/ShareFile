import axios from 'axios';

const loginApiUser = async (username,password) =>{
    try{
        const baseUrl = import.meta.env.VITE_API_BASE_URL;
        const response = await axios.post(`${baseUrl}/login`,{
            username,
            password
        })

        const {token} = response.data;
        
        //setHeaders
        axios.defaults.headers.common['Authorization'] = token;

        console.log(token)
        return response.data;
    }catch(err){
        console.error("Error in the LoginApi Request")
    }
}

export {
    loginApiUser
}