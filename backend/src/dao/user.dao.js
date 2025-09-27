import userModel from '../models/user.model.js';


export const findUserByEmail = async(email)=>{
    return await userModel.findOne({email})
}

export const findUserByEmailAndPass = async(email)=>{
    return await userModel.findOne({email}).select("+password");
}


export const findUserById = async(id)=>{
    console.log(id);
    const user =await userModel.findOne({_id:id});
    return await user;
}

export const createUser =async(name,email,password)=>{
    const newUser = await userModel.create({name,email,password});
    return newUser;
}

