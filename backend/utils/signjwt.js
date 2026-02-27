import jwt from "jsonwebtoken";

const signJwt = (data,secret) =>{
    if(data ==null){
        return -1;
    }
    const token  = jwt.sign(data,secret);
    return token;
}

export{
    signJwt
}