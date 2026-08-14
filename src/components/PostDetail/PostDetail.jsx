import React from 'react';
import { useLoaderData } from 'react-router';

const PostDetail = () => {
    const post = useLoaderData()
    console.log(post)
    return (
        <div className='border-2 rounded-2xl border-emerald-500 p-10 my-5'>
            <p className='text-2xl text-fuchsia-500'>{post.body}</p>
        </div>
    );
};

export default PostDetail;