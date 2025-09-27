import {  getAllShortUserUrls } from "../dao/short_Url.js";

export  const getAllUserUrls=async(req,res)=>{
    const {_id}= req.user;
    const urls= await getAllShortUserUrls(_id);
    console.log(urls,'url');
    res.status(200).json({urls});
}