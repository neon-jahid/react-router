import React from 'react';

import { useLoaderData } from 'react-router';
import User from './User';

function Users() {
    const userData = useLoaderData();
    console.log(userData);

    return (
        <div>
            <h2>This is Users data</h2>
            <div>
                {userData.map((user) => (
                    <User
                        key={user.id}
                        user={user}
                    />
                ))}
            </div>
        </div>
    );
}

export default Users;
