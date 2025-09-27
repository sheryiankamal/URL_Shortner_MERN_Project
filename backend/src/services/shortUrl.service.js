import { generateNonoId } from "../utils/helper.js";
import { checkCustomSlug, saveShortUrl } from "../dao/short_Url.js";

export const shortUrlServiceWithoutUser = async(url)=>{
    const shortUrl = generateNonoId(7);
    await saveShortUrl(url, shortUrl);
    return shortUrl;
}

export const shortUrlServiceWithUser = async(url, userId,slug=null)=>{
    const shortUrl = slug|| generateNonoId(7);
    const exist = await checkCustomSlug(slug);
    if(exist) return "Custom url already exists";
    await saveShortUrl(url, shortUrl, userId);
    return shortUrl;
}