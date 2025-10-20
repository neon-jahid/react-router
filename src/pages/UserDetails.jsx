import React from 'react';
import { useLoaderData } from 'react-router';

function UserDetails() {
    const user = useLoaderData();

    return (
        <div>
            <h2>User Details here</h2>
            <p>Name: {user.name}</p>
            <p>Website: {user.website}</p>
        </div>
    );
}

export default UserDetails;
