import jwt from 'jsonwebtoken'
import dotenv from 'dotenv';

dotenv.config();

function verifyJwt(token,secret){
    const verify = jwt.verify(token,secret);
    return verify;
}


const verify = async (req,res,next) =>{
    const token = req.headers["authorization"]

    const validToken = verifyJwt(token,process.env.JWT_SECRET);

    if(!validToken){
        return res.status(404).json(
            {msg:"Error in the jwt token or inauthorized access"}
        )
    }

    next()
}


export{
    verify
}
