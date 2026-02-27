import { UserModel } from "../models/UserModel.js";
import { PostModel } from "../models/PostModel.js";

const deleteUserPost = async (req,res) =>{
    try{
    const {username,postId} = req.query;

    const  user = await UserModel.findOne({
        username
    })

    const delePost = await PostModel.findByIdAndDelete(postId);

    const post = await UserModel.findByIdAndUpdate(user._id,
        { $pull: { posts: postId } },
        { new : true }
    );


        await user.save()
        return res.status(200).json({
            msg:"Deleted Successfully",
            postId
        })
    }catch(err){
        return res.status(500).json({
            msg:"Error in deleting the post"
        })
    }
}

export {
    deleteUserPost
}