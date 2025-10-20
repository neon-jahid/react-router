import React from 'react';
import { Link } from 'react-router';

function User({ user }) {
    const { name, email, phone, id } = user;
    return (
        <div className='border w-[30%] my-2'>
            <h2>{name}</h2>
            <p>Email: {email}</p>
            <p>
                <small>Phone: {phone}</small>
            </p>
            <Link
                className='border border-solid-gray rounded-sm my-2'
                to={`/users/${id}`}>
                Show Details
            </Link>
        </div>
    );
}

export default User;
