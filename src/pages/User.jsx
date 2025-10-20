import React, { Suspense, useState } from 'react';
import { Link } from 'react-router';
import UserDetails from './UserDetailsInfo';
import UserDetailsInfo from './UserDetailsInfo';

function User({ user }) {
    const [showInfo, setShowInfo] = useState(false);
    const { name, email, phone, id } = user;

    const userPromise = fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then((res) => res.json());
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
            <button
                onClick={() => setShowInfo(!showInfo)}
                className='border m-2 '>
                {showInfo ? 'Hide' : 'Show'} info
            </button>
            {showInfo && (
                <Suspense fallback={'Loading_________________________________________'}>
                    <UserDetailsInfo userPromise={userPromise}></UserDetailsInfo>
                </Suspense>
            )}
        </div>
    );
}

export default User;
