import axios from "axios"

export const createShortUrl= async (url, slug)=>{
    const {data}= await axios.post('api/create',{url, slug});
    return data.shortUrl;
}