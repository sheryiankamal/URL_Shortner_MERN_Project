import { findUserById } from "../dao/user.dao.js";
import { verifyToken } from "../utils/helper.js";

export const authMiddleWare= async(req,res,next)=>{
    const token =await req.cookies.accessToken;
    if(!token) return res.status(403).json({message:'unauthorized'});

    try{
        const decoded= verifyToken(token);
        const user= await findUserById(decoded);
        if(!user) return res.status(405).json({message:'unauthorized'});
        req.user =user;
        next();

    }catch(e){
        return res.status(405).json({message:'unauthorized'});
    }

}