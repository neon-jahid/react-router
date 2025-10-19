import { StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { createBrowserRouter, RouterProvider } from 'react-router';
import Home from './pages/Home';
import Root from './Router/Root';
import About from './pages/About';
import Contact from './pages/Contact';
import Users from './pages/Users';
import Todos from './pages/Todos';

const TodosPromise = fetch('https://jsonplaceholder.typicode.com/todos').then((res) => res.json());

const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        children: [
            {
                index: true,
                Component: Home,
            },
            {
                path: 'about',
                Component: About,
            },
            {
                path: 'contact',
                Component: Contact,
            },
            {
                path: 'users',
                loader: () => fetch('https://jsonplaceholder.typicode.com/users'),
                Component: Users,
            },
            {
                path: 'todos',
                element: (
                    <Suspense fallback={'Loading--------------'}>
                        <Todos TodosPromise={TodosPromise} />
                    </Suspense>
                ),
            },
        ],
    },
]);

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <RouterProvider router={router}></RouterProvider>
    </StrictMode>,
);
