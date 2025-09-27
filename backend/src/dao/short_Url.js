import shortUrlModel from '../models/shortUrl.js' 

export const saveShortUrl= async(longUrl, shortUrl, userId=null)=>{
    const newUrl =await new shortUrlModel({
        full_url :longUrl,
        short_url :shortUrl,
    });
    if(userId){
        newUrl.user= userId;
    }
    await newUrl.save();
}

export const getShortUrl =async(short_Url)=>{
    return await shortUrlModel.findOneAndUpdate({short_url: short_Url}, {$inc: {clicks:1}});
}

export const checkCustomSlug=async(slug)=>{
    return await shortUrlModel.findOne({short_url:slug});
}

export const getAllShortUserUrls= async (id)=>{
    return await shortUrlModel.find({user:id});
}