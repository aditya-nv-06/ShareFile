import mongoose from 'mongoose';

const PostSchema = new mongoose.Schema({
    postTitle:{
        type: String
    },
    postDescription:{
        type:String
    },
    postUrl:{
        type:String
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required: true,
        index:true
    }
},{
    timestamps:true
})


const PostModel = mongoose.model('Post',PostSchema)

export {
    PostModel
}