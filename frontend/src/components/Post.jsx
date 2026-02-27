import { useContext, useState } from "react";
import { createPostUser } from "../utils/createPost";
import { Usercontext } from "../UserProvider";
import { useNavigate } from "react-router";

const Post = ()=>{
    const [postTitle,setPostTitle] =useState("")
    const [postDescription,setDescription] = useState("")
    const [postUrl,setpostUrl] = useState(null);
    const { user } = useContext(Usercontext);
    const navigate = useNavigate();
    
    console.log(user)
    const handleTitle = (e) =>{
        const title = e.target.value;
        setPostTitle(title)
    }

    const handleDesc = (e) =>{
        const des = e.target.value;
        setDescription(des);
    }

    const handleFile = (e) =>{
        const file = e.target.files?.[0] ?? null;
        setpostUrl(file);
    }

    const handleSubmit = async (e) =>{
        e.preventDefault();
        const formData = new FormData();
        formData.append("postTitle", postTitle);
        formData.append("postDescription", postDescription);
        formData.append("username", user);
        if (postUrl) {
            formData.append("file", postUrl);
        }

        await createPostUser(formData);
    }


    return (
        <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6">
            <form
                className="mx-auto w-full max-w-xl rounded-3xl border border-slate-200/70 bg-white p-8 shadow-xl shadow-slate-200/60"
                onSubmit={handleSubmit}
            >
                <div className="mb-6 space-y-2">
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Create a new post</h1>
                    <p className="text-sm text-slate-500">Share a title, description, and an image.</p>
                </div>
                <div className="space-y-4">
                    <label className="flex flex-col gap-2 text-sm font-semibold text-slate-800">
                        Post title
                        <input
                            type="text"
                            value={postTitle}
                            placeholder="A short, descriptive title"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-normal text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200"
                            onChange={handleTitle}
                        />
                    </label>
                    <label className="flex flex-col gap-2 text-sm font-semibold text-slate-800">
                        Post description
                        <input
                            type="text"
                            value={postDescription}
                            placeholder="What is this post about?"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-normal text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200"
                            onChange={handleDesc}
                        />
                    </label>
                    <label className="flex flex-col gap-2 text-sm font-semibold text-slate-800">
                        Upload file
                        <input
                            type="file"
                            name="file"
                            className="w-full cursor-pointer rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-3 text-sm font-normal text-slate-700 file:mr-4 file:rounded-lg file:border-0 file:bg-indigo-50 file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-indigo-600 hover:file:bg-indigo-100 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200"
                            onChange={handleFile}
                        />
                    </label>
                </div>
                <button
                    type="submit"
                    className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-linear-to-r from-indigo-500 to-blue-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200/60 transition hover:-translate-y-0.5 hover:shadow-indigo-300/60"
                    onClick={()=>{
                        alert("Post created successful");
                        navigate('/')
                    }}
                >
                    Publish post
                </button>
            </form>
        </div>
    )
}

export default Post;