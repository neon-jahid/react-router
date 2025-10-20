import React from 'react';
import { Link, useNavigate } from 'react-router';

function Post({ post }) {
    const { title, userId, id } = post;
    const navigate = useNavigate();

    const handleHome = () => {
        navigate('/');
    };
    return (
        <div className='border my-3 w-[40%]'>
            <small>UserId: {userId}</small>
            <h2>Name: {title}</h2>

            <Link
                to={`/posts/${id}`}
                className='border cursor-pointer bg-amber-200'>
                Post Details
            </Link>
            <button
                className='cursor-pointer mx-4 border'
                onClick={handleHome}>
                Go to home
            </button>
        </div>
    );
}

export default Post;
