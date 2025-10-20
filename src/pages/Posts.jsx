import React from 'react';
import { useLoaderData } from 'react-router';
import Post from './Post';

function Posts() {
    const posts = useLoaderData();
    console.log(posts);
    return (
        <div>
            <h2>All the post are here</h2>
            <div>
                {posts.map((post) => (
                    <Post
                        key={post.id}
                        post={post}
                    />
                ))}
            </div>
        </div>
    );
}

export default Posts;
