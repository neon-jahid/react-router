import React from 'react';
import { useLoaderData } from 'react-router';

function Users() {
    const userData = useLoaderData();
    console.log(userData);

    return <div>This is Users data</div>;
}

export default Users;
