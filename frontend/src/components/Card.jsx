import { fetchPost } from "../utils/fetchPost.js";
import { useContext, useEffect, useState } from "react";
import { Usercontext } from "../UserProvider";
import { deletePostUser } from "../utils/deletePost.js";

const Card = () => {
    const { user } = useContext(Usercontext);
    const [posts, setPosts] = useState([]);

    const handleShare = async (item, fileUrl) => {
        const shareData = {
            title: item.postTitle,
            text: item.postDescription,
            url: fileUrl,
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
                return;
            }

            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(fileUrl);
                alert("Share link copied to clipboard");
                return;
            }

            window.prompt("Copy this link", fileUrl);
        } catch (error) {
            console.error("Share failed", error);
        }
    };

    useEffect(() => {
        let mounted = true;
        const load = async () => {
            const data = await fetchPost(user);
            if (!mounted) return;
            setPosts(data || []);
        };
        load();
        return () => {
            mounted = false;
        };
    }, [user,posts]);

    return (
        <>
            {posts.map((item) => {
                const fileUrl = `http://localhost:3000/uploads/${item.postUrl}`;
                const isPdf = Boolean(item.postUrl?.toLowerCase().endsWith(".pdf"));
                return (
                    <div
                        key={item._id || item.id}
                        className="border-2 border-gray-300 rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow"
                    >
                        <div className="mb-3">
                            <h4 className="text-xl font-bold text-gray-800">{item.postTitle}</h4>
                        </div>
                        <div className="mb-4">
                            <p className="text-gray-600 text-sm">{item.postDescription}</p>
                        </div>
                        <div>
                            {isPdf ? (
                                <iframe
                                    src={fileUrl}
                                    title={item.postTitle}
                                    className="h-64 w-full rounded-md border border-gray-200"
                                />
                            ) : (
                                <img
                                    src={fileUrl}
                                    alt="image"
                                    className="h-64 w-full object-cover rounded-md border border-gray-200"
                                />
                            )}
                        </div>
                        <div className="mt-4 flex gap-2">
                            <a
                                href={fileUrl}
                                download
                                className="flex-1 inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 active:bg-blue-800"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Download
                            </a>
                            <button
                                className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 active:bg-emerald-800"
                                onClick={() => handleShare(item, fileUrl)}
                            >
                                Share
                            </button>
                            <button className="inline-flex items-center justify-center rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 active:bg-red-800"
                                onClick={()=>
                                    {
                                        console.log("Post deleted")
                                        return deletePostUser(user,item._id)
                                    }
                                }
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                );
            })}
        </>
    );
};

export default Card;
