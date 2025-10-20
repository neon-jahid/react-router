import React, { use } from 'react';

function UserDetailsInfo({ userPromise }) {
    const user = use(userPromise);
    console.log(user);
    return (
        <div>
            <p>UserName:{user.username}</p>
            <p>Website: {user.website}</p>
            <p>Company: {user.company.bs}</p>
        </div>
    );
}

export default UserDetailsInfo;
