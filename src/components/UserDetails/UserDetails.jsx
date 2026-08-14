import React from 'react';
import { useLoaderData } from 'react-router';

const UserDetails = () => {
    const user = useLoaderData();
    // console.log(user)
    return (
        <div className='border-2 rounded-4xl p-10 my-5 flex flex-col justify-center gap-2 border-amber-600'>
            <h3>User details is here</h3>
            <p>{user.name}</p>
            <p>{user.website}</p>
        </div>
    );
};

export default UserDetails;