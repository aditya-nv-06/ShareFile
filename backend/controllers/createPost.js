import { PostModel } from "../models/PostModel.js";
import { UserModel } from "../models/UserModel.js";
import { postSchema } from "../types.js";

const createPost = async (req, res) => {
  try {
    const { postTitle, postDescription, username } = req.body;
    const fileName = req.file?.filename; 

 
    const validSchema = postSchema.safeParse({
      postTitle,
      postDescription
    });

    if (!validSchema.success) {
      return res.status(400).json({  
        msg: "Error in the inputs",
        errors: validSchema.error
      });
    }

   
    const findUser = await UserModel.findOne({ username });
    if (!findUser) { 
      return res.status(404).json({ msg: "User not found" });
    }
    const userId = findUser._id;

    
    const newPost = new PostModel({
      postTitle,
      postDescription,
      postUrl: fileName || null,  
      user: userId
    });

    const addPost = await newPost.save();

   
    const addUserPost = await UserModel.findByIdAndUpdate(
      userId,
      { $push: { posts: addPost._id } },
      { new: true }
    );

    return res.status(201).json({  
      msg: "postCreated", 
      postId: addPost._id,
      userId: userId,
      postFilename: fileName || null,  
      createDate: new Date().toLocaleDateString(),
      createAt: new Date().toLocaleTimeString()
    });

  } catch (err) {
    console.error(err);  
    return res.status(500).json({  
      msg: "Error in creating the post"
    });
  }
};



export {
    createPost
}