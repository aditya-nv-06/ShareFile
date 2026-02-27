import axios from "axios"

const deletePostUser = (username,postId) =>{
    const baseUrl = import.meta.env.VITE_API_BASE_URL;
    const response = axios.delete(`${baseUrl}/deletePost?username=${username}&postId=${postId}`)

    return response.data;
}

export {
    deletePostUser
}