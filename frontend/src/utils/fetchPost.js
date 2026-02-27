import axios from 'axios';  

const fetchPost = async (username) => {
    try {
        const baseUrl = import.meta.env.VITE_API_BASE_URL;
        const response = await axios.get(`${baseUrl}/posts?username=${username}`);  
        const posts = response.data.posts;
        console.log(posts);
        return posts;
    } catch (err) {
        console.error(err);
    }
};

export { fetchPost }; 
