import React from 'react';
import { Link } from 'react-router';

const Post = ({post}) => {
    const {id, title} = post;
    return (
        <div className='border-2 rounded-3xl border-blue-400 p-10 my-5'>
            <h1 className='text-2xl font-bold text-emerald-700 my-3'>{title}</h1>
            <Link to={`/posts/${id}`}>
                <button className="btn btn-info">Show Details</button>
            </Link>
        </div>
    );
};

export default Post;