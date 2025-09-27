import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getAllUserUrls } from '../api/User.api';

const UserUrls = () => {
    const { data: urls, isLoading, isError } = useQuery({
        queryKey: ['userUrls'],
        queryFn: getAllUserUrls,
        refetchInterval: 30000,
        staleTime: 0,
    });

    // State to track which URL's "Copy" button was clicked
    const [copiedId, setCopiedId] = useState(null);

    // Effect to reset the "Copied!" message after 2 seconds
    useEffect(() => {
        if (copiedId) {
            const timer = setTimeout(() => {
                setCopiedId(null);
            }, 2000);

            // Cleanup function to clear the timer if the component unmounts
            // or if a new URL is copied before the timer finishes
            return () => clearTimeout(timer);
        }
    }, [copiedId]);

    // Handler to copy the URL and update the state
    const handleCopy = (url, id) => {
        navigator.clipboard.writeText(url);
        setCopiedId(id);
    };

    // Correctly handle the case where urls might be undefined or null
    const urlsData = urls?.urls || [];
    console.log(urlsData);

    return (
        <div className="max-w-3xl mx-auto mt-4">
            <h2 className="text-2xl font-bold mb-6 text-center">Your URLs</h2>
            {isLoading ? (
                <div className="text-center py-6">Loading...</div>
            ) : isError ? (
                <div className="text-center py-6 text-red-500">Failed to load URLs.</div>
            ) : (
                <div className="overflow-y-scroll max-h-[200px]">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-blue-500 text-white sticky top-0">
                                <th className="py-2 px-4 border-2">Full URL</th>
                                <th className="py-2 px-4 border-2">Short URL</th>
                                <th className="py-2 px-4 border-2">Clicks</th>
                                <th className="py-2 px-4 border-2">Copy</th>
                            </tr>
                        </thead>
                        <tbody>
                            {urlsData.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="text-center py-6">No URLs found.</td>
                                </tr>
                            ) : (
                                urlsData.reverse().map((url) => (
                                    <tr key={url._id} className="border-b overflow-hidden">
                                        <td className="py-2 px-4 break-all">{url.full_url}</td>
                                        <td className="py-2 px-4 break-all">
                                            <a href={"http://localhost:3000/"+url.short_url} target="_blank" rel="noopener noreferrer" className="underline">
                                                {"http://localhost:3000/"+url.short_url}
                                            </a>
                                        </td>
                                        <td className="py-2 px-4 text-center">{url.click}</td>
                                        <td className="py-2 px-4 text-center">
                                            <button
                                                className={`px-3 py-1 rounded ${copiedId === url._id ? 'bg-green-500 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}
                                                onClick={() => handleCopy(url.short_url, url._id)}
                                            >
                                                {copiedId === url._id ? 'Copied!' : 'Copy'}
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default UserUrls;