import { UserModel } from "../models/UserModel.js";
import { userSchema } from "../types.js";
import dotenv from 'dotenv';

dotenv.config();

const secret = process.env.JWT_SECRET;

const registerUser = async (req,res) =>{
    try{
        const {email,username,password} = req.body;

        const validSchema = userSchema.safeParse({
            email,
            username,
            password
          })
          
        if(!validSchema.success){
            return res.status(404).json({
                msg:"Error in the inputs",
                err: validSchema.error
            })
         }

        const addUser = await UserModel({
            email,
            username,
            password
        })

    //saves the data 
        const saveUser = await addUser.save();
        
        
            return res.status(200).json({
                msg:"User Registered and token created",
                createAt: new Date().toLocaleDateString(),
                createTime: new Date().toLocaleTimeString(), 
            })
        

    }catch(err){
        res.json({
            msg:'Error in the saving the data',
            error: err.message
        })
    }


}

export {
    registerUser
}