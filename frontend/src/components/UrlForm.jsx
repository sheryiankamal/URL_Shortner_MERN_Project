import React, { useState } from 'react'
import axios from 'axios';
import { createShortUrl } from '../api/shortUrl.api';
import { useSelector } from 'react-redux';
import { queryClient } from '../main'

const UrlForm = () => {

  const [url, setUrl] = useState('');
  const [slug, setSlug] = useState('');
  const [shortUrls, setShortUrls] = useState([]);
  const [copied, setCopied] = useState(false);
  const {isAuthenticated} =useSelector((state)=>state.auth)

  
  const submitHandler = async (e) => {
    e.preventDefault();
    const data = await createShortUrl(url, isAuthenticated ? slug : undefined);
    if(!isAuthenticated) setShortUrls(prev => [data, ...prev]); // Add new URL to the beginning of the array
    queryClient.invalidateQueries({queryKey: ['userUrls']});
  }

  return (
    <>
      <form onSubmit={submitHandler} className='space-y-4' action="" method='post'>
        <div>
          <label htmlFor='url' className='block mb-1 font-medium'>Enter your URL</label>
          <input
            onChange={(e) => setUrl(e.target.value)}
            value={url}
            className='w-full px-3 py-2 border border-gray-300 rounded-md outline-none'
            type="url"
            id='url'
            placeholder='Enter your url'
            required
          />
        </div>
        {isAuthenticated && (
          <div>
            <label htmlFor='slug' className='block mb-1 font-medium'>Custom Slug (optional)</label>
            <input
              onChange={(e) => setSlug(e.target.value)}
              value={slug}
              className='w-full px-3 py-2 border border-gray-300 rounded-md outline-none'
              type="text"
              id='slug'
              placeholder='Custom slug'
            />
          </div>
        )}
        <button className='w-full bg-blue-500 text-white py-2 rounded-md cursor-pointer' type='submit'>
          Shorten URL
        </button>
      </form>

      {shortUrls.length !=0 &&(
        <div className='mt-6'>
          <h2 className='text-center text-2xl font-bold mb-5'>Your Shortened URLs</h2>
          <div className='space-y-3'>
            {shortUrls.map((shortUrl, idx) => (
              <div key={shortUrl} className='flex gap-2 items-center'> {/* Use shortUrl as key if unique */}
                <input className='flex-1 p-2 border border-gray-300 outline-none rounded-md' type="text" readOnly value={shortUrl} />
                <button
                  className={`rounded-md transition-colors duration-200 px-3 py-2 bg-gray-200 hover:bg-gray-300`}
                  onClick={() => {
                    navigator.clipboard.writeText(shortUrl);
                    setCopied(idx);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                >
                  {copied === idx ? 'Copied' : 'Copy'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  )
}

export default UrlForm