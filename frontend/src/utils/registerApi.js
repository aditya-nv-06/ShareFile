import axios from "axios";

const registerUserApi = async (email,username,password) =>{
    try{
    const baseUrl = import.meta.env.VITE_API_BASE_URL;
    const response =  await axios.post(`${baseUrl}/register`,{
        email,
        username,
        password
    })
    console.log(response.data)
    return response.data;
    }catch(err){
        console.error("Error in the registering user" + err.message)
    }
}

export{
    registerUserApi
}