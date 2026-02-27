import { UserModel } from "../models/UserModel.js";


const fetchPost = async (req,res) =>{
try{
   const {username} = req.query;

   const postFetchId = await UserModel.findOne({
    username
   });

   const userId = postFetchId._id;

   const Userposts = await UserModel.findById(userId).select('posts').populate('posts');

   return res.status(200).json({
    msg:"Fetched the post",
    fetchAt: new Date().toLocaleTimeString(),
    posts:Userposts.posts
   })
   
    }catch(err){
        return res.status(500).json({
            msg:"Error in the fetch post"
        })
    }
}


export {
    fetchPost
}