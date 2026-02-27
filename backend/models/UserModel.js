import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    email:{
        type: String,
        unique:true
    },
    username:{
        type: String,
        unique: true
    },
    password:{
        type: String,
    },
    posts:[{
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Post',
        default:[]
    }]
},{
    timestamps:true
})

const UserModel = mongoose.model('User',UserSchema);

export {
    UserModel
}