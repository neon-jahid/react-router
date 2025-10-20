import React from 'react';
import { useLoaderData } from 'react-router';

function PostDetails() {
    const post = useLoaderData();
    console.log(post);

    return (
        <div className='bg-green-200 w-[50%] h-auto border'>
            <h2>ID: {post.id}</h2>
            <p>Title: {post.title}</p>
            <p>Post body: {post.body}</p>
        </div>
    );
}

export default PostDetails;
