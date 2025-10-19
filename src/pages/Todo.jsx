import React from 'react';

function Todo({ todo }) {
    const { title, completed } = todo;
    return (
        <div className='my-2 border border-solid-black rounded-xl max-w-[20%]'>
            <h2>Title: {title}</h2>
            <p>Completed: {completed ? 'yes' : 'No'}</p>
        </div>
    );
}

export default Todo;
