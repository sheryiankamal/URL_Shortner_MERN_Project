
import { findUserByEmail, findUserById, createUser, findUserByEmailAndPass } from '../dao/user.dao.js';
import { signToken } from '../utils/helper.js';

export const registerUser= async(name,email,password)=>{
    const user= await findUserByEmail(email);
    if(user) return "User already exists";
    const newUser= await createUser(name,email,password);
    const token = signToken({id: newUser._id});
    return {newUser,token};
}

export const loginUser= async(email,password)=>{
    const user= await findUserByEmailAndPass(email);
    if(!user) return "Invalid credentials";

    const isPassValid= await user.comparePassword(password);
    if(!isPassValid) return "Invalid credentials";

    const token = signToken({id: user._id});
    return {token,user};
}

