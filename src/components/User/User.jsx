import React from 'react';
import { Link } from 'react-router';

const User = ({user}) => {
    // console.log(user)
    return (
        <div className='flex flex-col justify-center items-center border-2 rounded-3xl border-teal-500 p-5 my-5'>
            <h1>Name: {user.name}</h1>
            <p className='my-3'>Email: {user.email}</p>
            <p className='mb-5'>Phone: {user.phone}</p>
            <Link className='btn btn-accent' to={`/users/${user.id}`}>Show Details</Link>
        </div>
    );
};

export default User;