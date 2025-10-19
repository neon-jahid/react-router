import React from 'react';
import { use } from 'react';
import Todo from './Todo';

function Todos({ TodosPromise }) {
    const TodosData = use(TodosPromise);
    console.log(TodosData);

    return (
        <div>
            {TodosData.map((todo) => (
                <Todo
                    key={todo.id}
                    todo={todo}
                />
            ))}
        </div>
    );
}

export default Todos;
