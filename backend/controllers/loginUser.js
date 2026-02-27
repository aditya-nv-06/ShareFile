import { UserModel } from "../models/UserModel.js";
import { loginSchema } from "../types.js"
import { signJwt } from "../utils/signjwt.js";
import dotenv from 'dotenv';

dotenv.config();

const LoginUser = async(req,res)=>{
    try{
    const {username,password} = req.body;

    const validSchema = loginSchema.safeParse({
        username,
        password
    })

    if(!validSchema.success){
        return res.json({
            msg:"Error in the input"
        })
    }
    const checkUser = await UserModel.findOne({
         username:username
    })

    if(!checkUser){
        return res.status(404).json({
            msg:"User should be registered first"
        })
    }else{
        const token  = signJwt({username},process.env.JWT_SECRET);
        return res.status(200).json({
            msg:"User Logged in",
            loginTime: new Date().toLocaleTimeString(),
            token
        })
    }
    }catch(err){
        res.status(200).json({
            msg:"Error in the login",
            error: err.message
        })
    }

}


export{
    LoginUser
}