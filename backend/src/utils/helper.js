import { nanoid } from "nanoid"
import jwt from 'jsonwebtoken';

export const generateNonoId=(length)=>{
    return nanoid(length);
}

export const signToken= (payload)=>{
    return jwt.sign(payload, process.env.JWT_SECRET,{expiresIn:"1hr"})
}

export const verifyToken= (token)=>{
    const decoded=jwt.verify(token,process.env.JWT_SECRET);
    console.log(decoded);
    return decoded.id;
}